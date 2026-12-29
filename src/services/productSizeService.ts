import { prisma } from "../lib/prisma";

export async function listAll() {
    return prisma.productSize.findMany()
}

export async function create(nome: string, preco: number, productId: number) {
    return prisma.productSize.create({
        data: { nome, preco, productId }
    });
}

export async function findById(id: number) {
    return prisma.productSize.findUnique({
        where: { id },
        include: { product: true }
    })
}


export async function update(id: number, nome: string, preco: number, productId: number) {
    return prisma.productSize.update({
        where: { id },
        data: { nome, preco, productId }
    })
}

export async function remove(id: number) {
    return prisma.productSize.delete({
        where: { id }
    })
}