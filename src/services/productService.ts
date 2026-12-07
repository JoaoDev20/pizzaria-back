import { prisma } from "../lib/prisma";

export async function listarTodos(){
    return prisma.product.findMany({
        include: { category: true },
    });
}

export async function criar(nome: string, categoryId: number, descricao?: string){
    return prisma.product.create({
        data: { nome, descricao: descricao ?? null, categoryId}
    });
}

export async function buscarPorId(id: number){
    return prisma.product.findUnique({
        where: {id},
        include: { category: true },
    });
}

export async function atualizar(id: number, nome: string, categoryId: number, descricao?: string){
    return prisma.product.update({
        where: {id},
        data: {nome, descricao: descricao ?? null, categoryId}
    });
}

export async function excluir(id: number){
    return prisma.product.delete({
        where: {id}
    });
}