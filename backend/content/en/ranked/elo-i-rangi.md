# ELO System and Ranks

ELO reflects your competitive skill level in ranked mode.

Every win awards rating points, while a loss deducts them. The calculation uses the classical ELO formula with scale factor $K = 32$:

$$\Delta = \max\left(1, \; \text{round}\left(\frac{32}{1 + 10^{\frac{R_{\text{winner}} - R_{\text{loser}}}{400}}}\right)\right)$$

* **Win:** winner gains $+\Delta$ ELO.
* **Loss:** loser loses $-\Delta$ ELO (minimum ELO is clamped to zero).
* **Equal ELO:** $\Delta = 16$.
* **Draw:** $\Delta = 0$ for both players.

---

## Tiers and Divisions

There are **10 tiers** in total, each containing **3 divisions** (`I`, `II`, `III`). Each division spans **200 ELO**, making **30 ranks** in total (from 0 to 6000+ ELO):

| Tier | Division | ELO Range |
| --- | :---: | ---: |
| **Copper** | I | 0 - 199 |
| | II | 200 - 399 |
| | III | 400 - 599 |
| **Coal** | I | 600 - 799 |
| | II | 800 - 999 |
| | III | 1000 - 1199 |
| **Quartz** | I | 1200 - 1399 |
| | II | 1400 - 1599 |
| | III | 1600 - 1799 |
| **Lapis** | I | 1800 - 1999 |
| | II | 2000 - 2199 |
| | III | 2200 - 2399 |
| **Redstone** | I | 2400 - 2599 |
| | II | 2600 - 2799 |
| | III | 2800 - 2999 |
| **Iron** | I | 3000 - 3199 |
| | II | 3200 - 3399 |
| | III | 3400 - 3599 |
| **Gold** | I | 3600 - 3799 |
| | II | 3800 - 3999 |
| | III | 4000 - 4199 |
| **Emerald** | I | 4200 - 4399 |
| | II | 4400 - 4599 |
| | III | 4600 - 4799 |
| **Diamond** | I | 4800 - 4999 |
| | II | 5000 - 5199 |
| | III | 5200 - 5399 |
| **Netherite** | I | 5400 - 5599 |
| | II | 5600 - 5799 |
| | III | 5800+ |

At ELO >= 5800, the maximum rank is awarded: **Netherite III**.
