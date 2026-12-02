export class PlanAkwarium {
  constructor(dlugosc, szerokosc, wysokosc, styl) {
    this.dlugosc = Number(dlugosc)
    this.szerokosc = Number(szerokosc)
    this.wysokosc = Number(wysokosc)
    this.styl = styl
  }

  objetosc() {
    return Math.round((this.dlugosc * this.szerokosc * this.wysokosc) / 1000)
  }

  limitRyb() {
    return Math.max(1, Math.floor(this.objetosc() / 7))
  }

  podmianaTygodniowa() {
    return Math.round(this.objetosc() * 0.25)
  }

  podsumowanie() {
    return `Akwarium ${this.styl}: ${this.objetosc()} l, orientacyjnie do ${this.limitRyb()} małych ryb.`
  }
}
