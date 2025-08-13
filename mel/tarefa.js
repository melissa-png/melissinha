var usuarios = [];
var adicionarUsuario = function (novoUsuario) {
    usuarios.push(novoUsuario);
};
var exibirUsuarios = function () {
    console.log("=== Cadastro de Usuários ===");
    usuarios.forEach(function (u, i) {
        console.log("#".concat(i + 1));
        console.log("Nome: ".concat(u.nome));
        console.log("Email: ".concat(u.email));
        console.log("Idade: ".concat(u.idade));
        console.log("Situa\u00E7\u00E3o: ".concat(u.ativo ? "Ativo" : "Inativo"));
        console.log("-----------------------------");
    });
};
adicionarUsuario({ nome: "Mariana Costa", email: "mariana@teste.com", idade: 25, ativo: true });
adicionarUsuario({ nome: "João Pedro", email: "joao@teste.com", idade: 30, ativo: false });
adicionarUsuario({ nome: "Fernanda Dias", email: "fernanda@teste.com", idade: 21, ativo: true });
exibirUsuarios();
