import { prisma } from "../lib/prisma"

export async function listarTodas(){
    return prisma.category.findMany();
}


export async function criar(nome: string, icone?: string){
    return prisma.category.create({
        data: { nome, icone: icone ?? null},
    });
}


export async function buscarPorId(id: number){
    return prisma.category.findUnique({
        where: { id },
    });
}


export async function atualizar(id: number, nome: string, icone?: string){
  return prisma.category.update({
    where: {id},
    data: { nome, icone: icone ?? null},
  });
}


export async function excluir(id: number){
    return prisma.category.delete({
        where: { id }
    });
}