const mongoose = require('mongoose');
const validator = require('validator');

const ContatoSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    sobrenome: { type: String, required: false, default: '' },
    email: { type: String, required: false },
    telefone: { type: String, required: false },
    criadoEm: { type: Date, default: Date.now }
})

const ContatoModel = mongoose.model('Contato', ContatoSchema);

class Contato {
    constructor(body) {
        this.body = body,
            this.errors = [],
            this.contato = null
    }

    async cria() {
        this.valida();
        if (this.errors.length > 0) {
            return;
        }
        this.contato = await ContatoModel.create(this.body);

    }

    static async buscaId(id) {
        if (typeof id !== 'string') return;
        return await ContatoModel.findById(id);
    }

    valida() {
        this.cleanUp();
        if (this.body.email && !validator.isEmail(this.body.email)) {
            this.errors.push('Erro de usuário não logado');
        }

        if (!this.body.email && !this.body.telefone) {
            this.errors.push('É preciso mandar um contato, email ou telefone ao menos');
        }

    }

    cleanUp() {
        for (const key in this.body) {
            if (typeof this.body[key] !== 'string') {
                this.body[key] = String(this.body[key]);
            }
        }

        this.body = {
            nome: this.body.nome,
            sobrenome: this.body.sobrenome,
            email: this.body.email,
            telefone: this.body.telefone
        }
    }

    async edita(id){
        if(typeof id !== "string") return;
        if(this.errors.length > 0 ) return;
        this.valida();
        this.contato = await ContatoModel.findByIdAndUpdate(id, this.body, {new: true});

    }

    static async buscaId(id) {
        if (typeof id !== 'string') return;
        return await ContatoModel.findById(id);
    }

    static async buscaContatos(){
        const contatos = await ContatoModel.find().sort({criadoEm: 1});
        return contatos;
    }

    static async delete(id){
        if(typeof id !== 'string') return;
        const contato = await ContatoModel.findOneAndDelete({_id: id});
        return contato;
    }
}

module.exports = Contato;