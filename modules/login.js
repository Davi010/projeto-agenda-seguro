export default class Contato {
    constructor(formClass) {
        this.form = document.querySelector(formClass);
    }

    init() {
        if (!this.form) return;
        this.events();
    }

    events() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.validate();
        });
    }

    validate() {
        // verifica o formulário individual
        if (!this.form.checkValidity()) {
            this.form.classList.add('was-validated');
            return;
        }

        // se estiver válido, envia
        this.form.submit();
    }
}
