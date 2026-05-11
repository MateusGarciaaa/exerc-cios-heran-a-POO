class Pessoa {
    protected nome: string;
    protected idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar(): void {
        console.log(`Olá, sou ${this.nome} e tenho ${this.idade} anos.`);
    }
}

class Veiculo {
    protected marca: string;
    protected modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }

    exibirDados(): void {
        console.log(`Veículo — Marca: ${this.marca} | Modelo: ${this.modelo}`);
    }
}

class Funcionario {
    protected nome: string;
    protected idade: number;
    protected salario: number;

    constructor(nome: string, idade: number, salario: number) {
        this.nome = nome;
        this.idade = idade;
        this.salario = salario;
    }
}

class Conta {
    private saldo: number;

    constructor(saldo: number) {
        this.saldo = saldo;
    }

    getSaldo(): number {
        return this.saldo;
    }
}


// SUBCLASSES

class Aluno extends Pessoa {
    private matricula: string;
    private curso: string;

    constructor(nome: string, idade: number, matricula: string, curso: string) {
        super(nome, idade);
        this.matricula = matricula;
        this.curso = curso;
    }

    // Exercício 1 — exibirDadosAluno()
    exibirDadosAluno(): void {
        console.log(`[Aluno] Nome: ${this.nome} | Idade: ${this.idade} | Matrícula: ${this.matricula} | Curso: ${this.curso}`);
    }

    // Exercício 9 — sobrescrita de apresentar()
    apresentar(): void {
        console.log(`[Aluno] ${this.nome} | ${this.idade} anos | Matrícula: ${this.matricula} | Curso: ${this.curso}`);
    }
}

class Professor extends Pessoa {
    private disciplina: string;
    private registro: string;

    constructor(nome: string, idade: number, disciplina: string, registro: string = "N/A") {
        super(nome, idade);
        this.disciplina = disciplina;
        this.registro = registro;
    }

    // Exercício 5 e 9 — sobrescrita de apresentar()
    apresentar(): void {
        console.log(`[Professor] ${this.nome} | ${this.idade} anos | Disciplina: ${this.disciplina} | Registro: ${this.registro}`);
    }

    // Exercício 8
    darAula(): void {
        console.log(`Prof. ${this.nome} está dando aula de ${this.disciplina}.`);
    }
}

class Coordenador extends Pessoa {
    private departamento: string;

    constructor(nome: string, idade: number, departamento: string) {
        super(nome, idade);
        this.departamento = departamento;
    }

    // Exercício 6
    coordenar(): void {
        console.log(`Coord. ${this.nome} está gerenciando o departamento de ${this.departamento}.`);
    }
}

class Carro extends Veiculo {
    private quantidadePortas: number;

    constructor(marca: string, modelo: string, quantidadePortas: number) {
        super(marca, modelo);
        this.quantidadePortas = quantidadePortas;
    }

    // Exercício 2 e 7 — sobrescrita de exibirDados()
    exibirDados(): void {
        console.log(`[Carro] ${this.marca} ${this.modelo} — ${this.quantidadePortas} portas`);
    }

    // Exercício 7
    ligarAr(): void {
        console.log(`${this.modelo}: ar-condicionado ligado.`);
    }
}

class Moto extends Veiculo {
    private cilindradas: number;

    constructor(marca: string, modelo: string, cilindradas: number) {
        super(marca, modelo);
        this.cilindradas = cilindradas;
    }

    exibirDados(): void {
        console.log(`[Moto] ${this.marca} ${this.modelo} — ${this.cilindradas}cc`);
    }

    empinar(): void {
        console.log(`${this.modelo} empinou!`);
    }
}

class Caminhao extends Veiculo {
    private capacidadeToneladas: number;

    constructor(marca: string, modelo: string, capacidadeToneladas: number) {
        super(marca, modelo);
        this.capacidadeToneladas = capacidadeToneladas;
    }

    exibirDados(): void {
        console.log(`[Caminhão] ${this.marca} ${this.modelo} — capacidade: ${this.capacidadeToneladas}t`);
    }

    carregar(): void {
        console.log(`${this.modelo} está sendo carregado.`);
    }
}

class Gerente extends Funcionario {
    constructor(nome: string, idade: number, salario: number) {
        super(nome, idade, salario);
    }

    // Exercício 3
    exibirDadosGerente(): void {
        console.log(`[Gerente] Nome: ${this.nome} | Salário: R$ ${this.salario.toFixed(2)}`);
    }
}

class Secretario extends Funcionario {
    private setor: string;

    constructor(nome: string, idade: number, salario: number, setor: string) {
        super(nome, idade, salario);
        this.setor = setor;
    }

    // Exercício 8
    organizarDocumentos(): void {
        console.log(`${this.nome} está organizando documentos do setor ${this.setor}.`);
    }
}

class Zelador extends Funcionario {
    private area: string;

    constructor(nome: string, idade: number, salario: number, area: string) {
        super(nome, idade, salario);
        this.area = area;
    }

    // Exercício 8
    limparAmbiente(): void {
        console.log(`${this.nome} está limpando a área: ${this.area}.`);
    }
}

class ContaPremium extends Conta {
    constructor(saldo: number) {
        super(saldo);
    }

    // Exercício 4
    exibirSaldo(): void {
        // console.log(this.saldo);

        /*
        1. O código funciona?
        Não.

        2. Por que private impede esse acesso?
        Porque atributos private só podem ser acessados
        dentro da própria classe Conta.

        3. O que mudaria se fosse protected?
        As subclasses poderiam acessar normalmente.
        */

        console.log(`Saldo da conta premium: R$ ${this.getSaldo().toFixed(2)}`);
    }
}


// EXERCÍCIO 1 — Pessoa e Aluno
console.log("========== EXERCÍCIO 1 ==========");
const aluno1 = new Aluno("Carlos", 20, "2024001", "Ciência da Computação");
aluno1.exibirDadosAluno();


// EXERCÍCIO 2 — Veiculo e Carro (uso de super no construtor)
console.log("\n========== EXERCÍCIO 2 ==========");
const carro2 = new Carro("Toyota", "Corolla", 4);
carro2.exibirDados();


// EXERCÍCIO 3 — Funcionario e Gerente (atributos protected)
console.log("\n========== EXERCÍCIO 3 ==========");
const gerente3 = new Gerente("Ana Paula", 38, 8500);
gerente3.exibirDadosGerente();


// EXERCÍCIO 4 — Conta (private) e ContaPremium
console.log("\n========== EXERCÍCIO 4 ==========");
const conta4 = new ContaPremium(5000);
conta4.exibirSaldo();


// EXERCÍCIO 5 — Pessoa, Aluno e Professor (sobrescrita)
console.log("\n========== EXERCÍCIO 5 ==========");
const aluno5 = new Aluno("Beatriz", 19, "2024002", "Engenharia");
aluno5.exibirDadosAluno();

const prof5 = new Professor("Roberto", 45, "Matemática");
prof5.apresentar();


// EXERCÍCIO 6 — Sistema com Pessoa, Aluno, Professor, Coordenador
console.log("\n========== EXERCÍCIO 6 ==========");
const aluno6 = new Aluno("Felipe", 21, "2024003", "Sistemas de Informação");
aluno6.apresentar();

const prof6 = new Professor("Márcia", 38, "Física");
prof6.darAula();

const coord6 = new Coordenador("Jorge", 52, "Exatas");
coord6.coordenar();


// EXERCÍCIO 7 — Veiculo, Carro, Moto, Caminhao
console.log("\n========== EXERCÍCIO 7 ==========");
const carro7 = new Carro("Honda", "Civic", 4);
carro7.exibirDados();
carro7.ligarAr();

const moto7 = new Moto("Yamaha", "MT-07", 689);
moto7.exibirDados();
moto7.empinar();

const caminhao7 = new Caminhao("Volvo", "FH", 25);
caminhao7.exibirDados();
caminhao7.carregar();


// EXERCÍCIO 8 — Funcionario: Professor, Secretario, Zelador
console.log("\n========== EXERCÍCIO 8 ==========");
const prof8 = new Professor("Silvana", 41, "Programação", "PROF-0421");
prof8.darAula();

const sec8 = new Secretario("Renato", 35, 2800, "Administrativo");
sec8.organizarDocumentos();

const zel8 = new Zelador("Dona Maria", 50, 1800, "Pátio e Corredores");
zel8.limparAmbiente();


// EXERCÍCIO 9 — Sistema completo com 2 objetos de cada
console.log("\n========== EXERCÍCIO 9 ==========");
const alunoA = new Aluno("Gabriel", 18, "2025001", "Desenvolvimento de Sistemas");
const alunoB = new Aluno("Larissa", 20, "2025002", "Redes de Computadores");

const profA = new Professor("Dr. Eduardo", 47, "Banco de Dados", "PROF-0422");
const profB = new Professor("Profa. Camila", 33, "Programação Web", "PROF-0835");

alunoA.apresentar();
alunoB.apresentar();
profA.apresentar();
profB.apresentar();
