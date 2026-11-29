
export type Mensagem = {
  id: number;
  texto: string;
  autor: 'escola' | 'responsavel';
  dataHora: string;
};

let mensagensMock: Mensagem[] = [
  {
    id: 1,
    texto: 'Boa tarde!',
    autor: 'escola',
    dataHora: new Date().toISOString(),
  },
];

export async function listarMensagens(): Promise<Mensagem[]> {
  return [...mensagensMock];
}

export async function criarMensagem(
  texto: string,
  autor: 'escola' | 'responsavel'
): Promise<Mensagem> {
  const novaMensagem: Mensagem = {
    id: Date.now(),
    texto,
    autor,
    dataHora: new Date().toISOString(),
  };

  mensagensMock.push(novaMensagem);
  return novaMensagem;
}

export async function editarMensagem(
  id: number,
  texto: string
): Promise<void> {
  mensagensMock = mensagensMock.map((mensagem) =>
    mensagem.id === id ? { ...mensagem, texto } : mensagem
  );
}

export async function excluirMensagem(id: number): Promise<void> {
  mensagensMock = mensagensMock.filter(
    (mensagem) => mensagem.id !== id
  );
}
