// 1 //
function salom(ism) {
    return console.log("salom " + ism);
}

salom("Burxoniddin");
// 2 //
function soglik(yosh, ves) {
    if (yosh < 13 && ves > 54 || yosh < 18 && ves > 70 || yosh < 100 && ves > 90) {
        console.log("sog'ligingiz yomon");
    } else if (yosh < 13 && ves > 44 || yosh < 18 && ves > 50 || yosh < 100 && ves > 70) {
        console.log("sog'ligingiz o'rtacha");
    } else if (yosh < 13 && ves > 34 || yosh < 18 && ves > 40 || yosh < 100 && ves > 50) {
        console.log("sog'ligingiz yaxshi");
    }
}

soglik(21, 75);
// 3 //
const obj = {
    id : 45789632,
    balans : 2000,
    pulQoshish (depozit) {
        this.balans+=depozit;
        console.log("sizning hisobingizga " + depozit + " qo'shildi");
    },
    pulYechish (pul) {
        if (this.balans < pul) {
            console.log("yetarli emas!");
        } else {
            this.balans -= pul;
            console.log("sizning hisobingizdan "+ pul + " yechib olindi");
        }
    },
    balansKorish (raqam) {
        if (raqam === this.id) {
            console.log(this.balans)
        }
    }
}

obj.balansKorish(45789632);
obj.pulQoshish(4000);
obj.balansKorish(45789632);
obj.pulYechish(200);
obj.balansKorish(45789632);
// 4 //
function CreateAnimal (name1, age1) {
    this.name = name1;
    this.age = age1;
}

const animal1 = new CreateAnimal("tiger", 24);
console.log(animal1);
// 5 //
class Hayvon {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    ovoz_chiqar() {
        console.log(this.name, " ovoz chiqaryapti");
    }
}

class Yirtqich extends Hayvon {
    ov_qil() {
        console.log(this.name + " ov qilmoqda");
    }
}

class Othor extends Hayvon {
    otla() {
        console.log(this.name + " o'tlamoqda");
    }
}

const h1 = new Hayvon("mushuk", 3);
const h2 = new Yirtqich("yo'lbars", 10);
const h3 = new Othor("kiyik", 5);

h1.ovoz_chiqar();
h2.ovoz_chiqar();
h2.ov_qil();
h2.otla();
h3.otla();