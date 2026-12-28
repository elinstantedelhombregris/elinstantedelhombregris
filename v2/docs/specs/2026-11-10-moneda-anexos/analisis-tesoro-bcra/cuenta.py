#!/usr/bin/env python3
"""Rehace la cuenta del análisis «¿El Tesoro se financia con el Banco Central?».

Fuente única: la API pública de estadísticas del BCRA (sin clave).
    https://api.bcra.gob.ar/estadisticas/v4.0/monetarias/{id}
Uso:  python3 cuenta.py            (baja las series y hace la cuenta)
      python3 cuenta.py --sin-bajar (usa series.json ya bajado)
Solo biblioteca estándar. Todas las cifras en millones de pesos, salvo indicación.
Los datos son del BCRA; este script no los altera: suma y resta.
"""
import json, math, os, sys, time, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
ARCH = os.path.join(AQUI, "series.json")
DESDE, HASTA = "2022-12-01", "2026-11-10"
IDS = {
    46: "Total de factores de la base monetaria",
    47: "Compras netas de divisas al sector privado y otros",
    48: "Compras netas de divisas al Tesoro",
    49: "Adelantos transitorios al Tesoro",
    50: "Transferencia de utilidades al Tesoro",
    51: "Resto de operaciones con el Tesoro",
    52: "Pases", 53: "LELIQ y NOTALIQ", 54: "Redescuentos y adelantos",
    55: "Intereses de pasivos remunerados", 56: "LEBAC y NOBAC",
    57: "Rescate de cuasimonedas", 58: "Letras fiscales de liquidez",
    59: "Otras operaciones",
    71: "Base monetaria (saldo)",
    5: "Tipo de cambio mayorista de referencia (pesos por dólar)",
    78: "Variación de reservas por compra de divisas (millones de USD)",
    79: "Variación de reservas por operaciones con organismos internacionales (millones de USD)",
    80: "Variación de reservas por otras operaciones del sector público (millones de USD)",
    84: "Tipo de cambio de valuación contable (pesos por dólar)",
    198: "«Otros» (saldo; pasivo del BCRA, sin descripción en la API)",
    1225: "Adelantos transitorios al Gobierno (saldo nominal)",
    1265: "Depósitos del Gobierno en el BCRA, en pesos (saldo)",
    1266: "Depósitos del Gobierno en el BCRA, en moneda extranjera (saldo, en pesos)",
}
UA = "cuenta-tesoro-bcra/1.0 (python-urllib; lectura de series publicas)"
URL = "https://api.bcra.gob.ar/estadisticas/v4.0/monetarias/{}?desde={}&hasta={}&limit=1000&offset={}"

def bajar():
    out = {}
    for i in IDS:
        filas, tramos = [], [("2022-12-01", "2024-06-30"), ("2024-07-01", "2025-12-31"), ("2026-01-01", HASTA)]
        for d, h in tramos:
            off = 0
            while True:
                req = urllib.request.Request(URL.format(i, d, h, off), headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=60) as r:
                    j = json.load(r)
                res = j.get("results", [])
                det = res[0].get("detalle", []) if res and "detalle" in res[0] else res
                filas.extend(det)
                cnt = (j.get("metadata", {}).get("resultset", {}) or {}).get("count", 0)
                off += 1000
                if off >= cnt or not det:
                    break
                time.sleep(0.2)
            time.sleep(0.2)
        out[str(i)] = filas
        print("  bajado", i, len(filas), "filas", file=sys.stderr)
    json.dump(out, open(ARCH, "w"))

def main():
    if "--sin-bajar" not in sys.argv:
        bajar()
    S = {int(k): {r["fecha"]: r["valor"] for r in v} for k, v in json.load(open(ARCH)).items()}
    suma = lambda k, a, b: sum(v for f, v in S[k].items() if a <= f <= b)
    def saldo(k, f):
        c = [x for x in sorted(S[k]) if x <= f]
        return c[-1], S[k][c[-1]]
    dias = sorted(S[46])
    ult = dias[-1]
    print("Último día con factores publicados:", ult)

    print("\n1. Identidad: la suma de los factores 47 a 59 es el total (46), todos los días")
    mal = sum(1 for f in dias if abs(sum(S[k].get(f, 0) for k in range(47, 60)) - S[46][f]) > 1)
    print("   días en que no cierra:", mal, "de", len(dias))

    print("\n2. Factores de la base monetaria por año (millones de pesos)")
    per = [("2023", "2023-01-01", "2023-12-31"), ("2024", "2024-01-01", "2024-12-31"),
           ("2025", "2025-01-01", "2025-12-31"), ("2026 hasta " + ult, "2026-01-01", ult)]
    print("   %-52s" % "" + "".join("%18s" % p[0] for p in per))
    for k in list(range(47, 60)) + [46]:
        print("   %-52s" % ("%d %s" % (k, IDS[k])) + "".join("%18.0f" % suma(k, a, b) for _, a, b in per))
    print("   %-52s" % "48+49+50+51  Efecto neto del Tesoro" + "".join("%18.0f" % sum(suma(k, a, b) for k in (48, 49, 50, 51)) for _, a, b in per))
    for f in ("2024-12-30", "2025-12-30", ult):
        print("   base monetaria al", *saldo(71, f))

    print("\n3. Días con adelantos transitorios o utilidades distintos de cero, desde 2023")
    print("   adelantos:", [(f, round(v)) for f, v in sorted(S[49].items()) if abs(v) > 1])
    print("   utilidades:", [(f, round(v)) for f, v in sorted(S[50].items()) if abs(v) > 1])
    print("   saldo nominal de adelantos:", saldo(1225, "2024-12-30"), saldo(1225, "2025-12-30"), saldo(1225, ult))

    print("\n4. La cuenta en pesos del Tesoro en el BCRA (id 1265) contra el factor 51, día por día, 2026")
    fs = [f for f in sorted(S[1265]) if f in S[51]]
    dif = {}
    for p, f in zip(fs, fs[1:]):
        if f >= "2026-01-01":
            dif[f] = (S[1265][f] - S[1265][p]) + S[51][f]
    v = sorted(abs(x) for x in dif.values())
    print("   días comparados:", len(dif), "| mediana de |Δsaldo + factor 51|:", round(v[len(v) // 2]), "| percentil 90:", round(v[int(len(v) * .9)]))
    print("   días en que la diferencia supera 100.000:", [(f, round(x)) for f, x in sorted(dif.items()) if abs(x) > 100000])
    for f in ("2025-12-30", "2026-05-20", "2026-05-21", "2026-05-22", "2026-05-26", ult):
        print("   saldo en pesos", f, S[1265].get(f), "| en moneda extranjera (en pesos)", S[1266].get(f))

    print("\n5. De dónde salió y adónde fue la plata de esa cuenta, 30/12/2025 a", ult)
    a, b = "2026-01-01", ult
    util = suma(50, a, b); adel = suma(49, a, b)
    neto = sum(suma(k, a, b) for k in (48, 49, 50, 51))
    dol = -suma(48, a, b)
    dD = S[1265][ult] - S[1265]["2025-12-30"]
    # Umbral: se toma como pago al BCRA sin efecto en la base todo día en que la cuenta y la serie 51
    # difieren en más de 100.000 millones. En 2026 hay uno solo, el 26/5. Si una revisión de datos
    # creara otro, este renglón dejaría de ser «la recompra de letras» y habría que mirarlo a mano.
    letras = -sum(x for x in dif.values() if abs(x) > 100000)
    resto = (util + adel - neto) - (letras + dol + dD)
    print("   ENTRÓ  utilidades del BCRA ........................ %12.0f" % util)
    print("   ENTRÓ  adelantos del BCRA ......................... %12.0f" % adel)
    print("   ENTRÓ  desde el resto del sistema, neto (−efecto) . %12.0f   (impuestos, deuda, otras cuentas: la serie no los separa)" % (-neto))
    print("   SALIÓ  pagos al BCRA sin efecto en la base ........ %12.0f   (el 26/5: recompra de letras intransferibles)" % letras)
    print("   SALIÓ  dólares comprados al BCRA .................. %12.0f" % dol)
    print("   QUEDÓ  aumento del saldo en pesos ................. %12.0f" % dD)
    print("   diferencias diarias chicas sin identificar ........ %12.0f" % resto)

    print("\n6. Compras de dólares del Tesoro al BCRA: pesos (factor 48) y tipo de cambio mayorista del día")
    for f in sorted(S[48]):
        if f >= "2026-01-01" and abs(S[48][f]) > 1:
            tc = S[5].get(f)
            print("   %s  %12.0f pesos | mayorista %.2f | equivale a USD %.0f millones si fue a ese precio" % (f, -S[48][f], tc, -S[48][f] / tc))

    print("\n6b. Contraste del precio: pesos pagados contra lo que subió ese día el saldo en dólares del Tesoro")
    print("    (saldo en moneda extranjera, serie 1266, convertido con el tipo de cambio de valuación, serie 84;")
    print("     se suman los dólares que ese día salieron de reservas por pagos del sector público o a organismos)")
    fme = sorted(S[1266]); tcd = sorted(S[5])
    for f in sorted(S[48]):
        if f >= "2026-01-01" and abs(S[48][f]) > 1:
            i = fme.index(f); ant = fme[i - 1]
            d = S[1266][f] / S[84][f] - S[1266][ant] / S[84][ant]
            sp, org = S[80].get(f, 0.0), S[79].get(f, 0.0)
            j = tcd.index(f)
            print("    %s  pesos %9.0f | Δ saldo USD %7.1f | reservas: sector público %8.1f, organismos %8.1f | mayorista del día %.2f, del día anterior %.2f"
                  % (f, -S[48][f], d, sp, org, S[5][f], S[5][tcd[j - 1]]))

    print("\n7. Compras de dólares al sector privado, 2026")
    print("   pesos emitidos (47):", round(suma(47, a, b)), "| dólares comprados (78):", round(suma(78, a, b)))

    print("\n8. «Otras operaciones» (59) contra el cambio del saldo «Otros» (198), 2026")
    fs = [f for f in sorted(S[198]) if f in S[59]]
    x, y = [], []
    for p, f in zip(fs, fs[1:]):
        if f >= "2026-01-01":
            x.append(S[198][f] - S[198][p]); y.append(S[59][f])
    n = len(x); mx = sum(x) / n; my = sum(y) / n
    r = sum((p - mx) * (q - my) for p, q in zip(x, y)) / math.sqrt(sum((p - mx) ** 2 for p in x) * sum((q - my) ** 2 for q in y))
    print("   correlación diaria: %.2f (n=%d)" % (r, n))
    print("   suma de «otras operaciones»:", round(sum(y)), "| cambio del saldo «Otros»:", round(sum(x)), "| parte sin explicar:", round(sum(y) + sum(x)))
    bruto = {k: sum(abs(S[k][f]) for f in dias if f >= "2026-01-01") for k in range(47, 60)}
    tot = sum(bruto.values())
    print("   peso de cada factor en el movimiento bruto de 2026:", {k: "%.0f%%" % (100 * v / tot) for k, v in bruto.items() if v > 0})

def extra():
    S = {int(k): {r["fecha"]: r["valor"] for r in v} for k, v in json.load(open(ARCH)).items()}
    suma = lambda k, a, b: sum(v for f, v in S[k].items() if a <= f <= b)
    def saldo(k, f):
        c = [x for x in sorted(S[k]) if x <= f]
        return S[k][c[-1]]
    print("\n9. 2026 mes por mes: efecto neto del Tesoro en la base (48+49+50+51) y saldo en pesos de su cuenta a fin de mes")
    for m in range(1, 12):
        a, b = "2026-%02d-01" % m, "2026-%02d-31" % m
        print("   %s  efecto neto %10.0f | saldo %10.0f" % (a[:7], sum(suma(k, a, b) for k in (48, 49, 50, 51)), saldo(1265, b)))
    print("\n10. «Otras operaciones» (59) sin los pases (más la variación del saldo 198), mes por mes")
    print("    Según las notas del BCRA, lo que queda mezcla compra y venta de títulos, gastos y futuros.")
    fs = sorted(S[198]); res = {}
    for p, f in zip(fs, fs[1:]):
        if f in S[59] and f >= "2026-01-01":
            res[f[:7]] = res.get(f[:7], 0) + S[59][f] + (S[198][f] - S[198][p])
    for k in sorted(res):
        print("   %s  %10.0f" % (k, res[k]))
    print("   enero+febrero: %.0f | total: %.0f" % (res["2026-01"] + res["2026-02"], sum(res.values())))
    print("\n11. La fórmula del FMI leída literalmente (utilidades − 4 billones − recompra − aumento de la cuenta en pesos)")
    print("    NO está validada: aplicada a 2025 no reproduce el número que publicó el Fondo.")
    for f in ("2026-03-31", "2026-06-30", "2026-09-30", "2026-11-02"):
        u = 24_400_000 if f >= "2026-05-21" else 0
        r = 18_400_259 if f >= "2026-05-26" else 0
        fr = 4_000_000 if u else 0
        print("   %s  %10.0f" % (f, u - fr - r - (saldo(1265, f) - S[1265]["2025-12-30"])))
    print("   prueba hacia atrás, 31/7/2025 a 30/12/2025 (sin utilidades): %.0f  | el FMI publicó −162.400" % (-(S[1265]["2025-12-30"] - S[1265]["2025-07-31"])))

if __name__ == "__main__":
    main()
    extra()
