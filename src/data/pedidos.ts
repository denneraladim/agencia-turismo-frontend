// como o pedido chega da API (no site publicado, o telefone vem escondido em parte)
export interface Pedido {
    id: number;
    nome: string;
    telefone: string;
    destino: string;
    data: string;
    atendido: boolean;
    // false no site publicado, onde a API não deixa excluir
    excluivel: boolean;
}
