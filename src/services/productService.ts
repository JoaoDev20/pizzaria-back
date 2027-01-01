import { prisma } from "../lib/prisma";

export async function listAll(){
    return prisma.product.findMany({
        include: { category: true, sizes: true },
    });
}

export async function create(nome: string, categoryId: number, descricao?: string){
    return prisma.product.create({
        data: { nome, categoryId,descricao: descricao ?? null}
    });
}

export async function findByID(id: number){
    return prisma.product.findUnique({
        where: {id},
        include: { category: true, sizes: true},
    });
}

export async function update(id: number, nome: string, categoryId: number, descricao?: string){
    return prisma.product.update({
        where: {id},
        data: {nome, descricao: descricao ?? null, categoryId}
    });
}

export async function delet(id: number){
    return prisma.product.delete({
        where: {id}
    });
}