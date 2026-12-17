abstract class Enemy  {
    position: number;
    stun: boolean = false;
    type: string;
    currentHP: number;
    maxHP: number;
    attackPower: number;
    constructor(currentHP: number, maxHP: number, attackPower: number, type: string,  position: number) {
        this.currentHP = currentHP;
        this.maxHP = maxHP;
        this.attackPower = attackPower;
        this.type = type;
        this.position = position;
    }
    isAlive(): boolean {
        return this.currentHP > 0;
    }
    receiveDamage(damage: number): void {
        this.currentHP -= damage;
    }
    pickCombattant(combattants: Enemy[]): Enemy | null {
        return combattants.length > 1 ? combattants[Math.floor(Math.random() * combattants.length)] : null;
    }
    attack(target: Enemy): void {
        if (this.stun) {
            this.stun = false;
            return;
        }
        target.receiveDamage(this.attackPower);
    }
    toString(): string {
        return `${this.type}: HP ${this.currentHP}/${this.maxHP}, Attack Power: ${this.attackPower}, Position: ${this.position}, Stun: ${this.stun}, Alive: ${this.isAlive()}`;
    }
}

class Fighter extends Enemy {
    constructor(currentHP: number, position: number) {
        //super(currentHP, maxHP, attackPower, type);
        super(currentHP, 100, 10, "Fighter", position);
    }
    attack(target: Enemy): void {
        if (this.stun) {
            this.stun = false;
            return;
        }
        target.receiveDamage(this.attackPower + 5);
    }
}

class Knight extends Fighter {
    armor: number = 5;
    constructor(currentHP: number, position: number) {
        super(currentHP, position);
    }
    receiveDamage(damage: number): void {
        this.currentHP -= Math.max(damage - this.armor, 0);
    }
}

class Sorcerer extends Enemy {
    maxMana: number = 30;
    mana: number = 30;
    constructor(currentHP: number, position: number) {
        super(currentHP, 100, 5, "Sorcerer", position);
    }

    attack(target: Enemy): void {
        if (this.mana >= 10) {
            target.receiveDamage(this.attackPower + 20);
            this.mana -= 10;
        } else {
            target.receiveDamage(this.attackPower);
            this.mana += 5; 
        }
    }
}

class Beast extends Enemy {
    constructor(currentHP: number, position: number) {
        super(currentHP, 100, 10, "Beast", position);
    }
    attack(target: Enemy): void {
        target.receiveDamage(this.attackPower);
        if (Math.random() < 0.3) {
            target.stun = true;
        }
    }
}




const combatants: Enemy[] = [new Fighter(100, 0), new Knight(100, 1), new Sorcerer(100, 2), new Beast(100, 3)];


class Combat {

}