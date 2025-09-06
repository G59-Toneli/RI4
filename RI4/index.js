
export class Cliente {             
    #cpf // cpf privado
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get cpf() {
        return this.#cpf
    }

    nomeMaiusculo() {
        return this.nome.toUpperCase()
    }

    nomeMinusculo() {
        return this.nome.toLowerCase()
    }

    enderecoCompleto() {
        return this.endereco.formatar()
    }
}

export class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

export class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    formatar() {
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}`
    }

    cidadeMaiuscula() {
        return this.cidade.toUpperCase()
    }

    estadoMinusculo() {
        return this.estado.toLowerCase()
    }
}

export class Empresa {
    #cnpj //cnpj privado
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.endereco = endereco
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get cnpj() {
        return this.#cnpj
    }

    detalhe() {         // relatorio
        let texto = "======= EMPRESA =======\n"
        texto += `Razão Social : ${this.razaoSocial}\n`
        texto += `Nome Fantasia: ${this.nomeFantasia}\n`
        texto += `CNPJ        : ${this.#cnpj}\n`
        texto += `Endereço    : ${this.endereco.formatar()}\n`
        texto += "\n>> Telefones da Empresa:\n"
        for (const tel of this.telefones) {
            texto += `   (${tel.ddd}) ${tel.numero}\n`
        }
        texto += "\n>> Clientes Cadastrados:\n"
        for (const cli of this.clientes) {
            texto += `\nNome: ${cli.nome}\nCPF: ${cli.cpf}\n`
            texto += `Endereço: ${cli.enderecoCompleto()}\n`
            for (const tel of cli.telefones) {
                texto += `   Telefone: (${tel.ddd}) ${tel.numero}\n`
            }
            texto += "------------------------\n"
        }
        return texto
    }
}

console.log(empresa.detalhe())




