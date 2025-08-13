type Usuario = {
  nome: string;
  email: string;
  idade: number;
  ativo: boolean;
};

const usuarios: Usuario[] = [];

const adicionarUsuario = (novoUsuario: Usuario): void => {
  usuarios.push(novoUsuario);
};

const exibirUsuarios = (): void => {
  console.log("=== Cadastro de Usuários ===");
  usuarios.forEach((u, i) => {
    console.log(`#${i + 1}`);
    console.log(`Nome: ${u.nome}`);
    console.log(`Email: ${u.email}`);
    console.log(`Idade: ${u.idade}`);
    console.log(`Situação: ${u.ativo ? "Ativo" : "Inativo"}`);
    console.log("-----------------------------");
  });
};

adicionarUsuario({ nome: "Mariana Costa", email: "mariana@teste.com", idade: 25, ativo: true });
adicionarUsuario({ nome: "João Pedro", email: "joao@teste.com", idade: 30, ativo: false });
adicionarUsuario({ nome: "Fernanda Dias", email: "fernanda@teste.com", idade: 21, ativo: true });

exibirUsuarios();
