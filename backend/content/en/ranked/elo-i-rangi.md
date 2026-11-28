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

There are **10 tiers** in total, each containing **3 divisions** (`I`, `II`, `III`). Each division spans **200 ELO**, making **30 ranks** in total (from 0 to 6000+ ELO).

| Tier | Division | ELO Range |
| --- | --- | ---: |
| **Copper** | I<br>II<br>III | 0 - 199<br>200 - 399<br>400 - 599 |
| **Coal** | I<br>II<br>III | 600 - 799<br>800 - 999<br>1000 - 1199 |
| **Quartz** | I<br>II<br>III | 1200 - 1399<br>1400 - 1599<br>1600 - 1799 |
| **Lapis** | I<br>II<br>III | 1800 - 1999<br>2000 - 2199<br>2200 - 2399 |
| **Redstone** | I<br>II<br>III | 2400 - 2599<br>2600 - 2799<br>2800 - 2999 |
| **Iron** | I<br>II<br>III | 3000 - 3199<br>3200 - 3399<br>3400 - 3599 |
| **Gold** | I<br>II<br>III | 3600 - 3799<br>3800 - 3999<br>4000 - 4199 |
| **Emerald** | I<br>II<br>III | 4200 - 4399<br>4400 - 4599<br>4600 - 4799 |
| **Diamond** | I<br>II<br>III | 4800 - 4999<br>5000 - 5199<br>5200 - 5399 |
| **Netherite** | I<br>II<br>III | 5400 - 5599<br>5600 - 5799<br>5800+ |

At ELO >= 5800, the maximum rank is awarded: **Netherite III**.
