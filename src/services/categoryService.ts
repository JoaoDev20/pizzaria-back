import { prisma } from "../lib/prisma"

export async function listAll(){
    return prisma.category.findMany();
}


export async function create(nome: string, icone?: string){
    return prisma.category.create({
        data: { nome, icone: icone ?? null},
    });
}


export async function findByID(id: number){
    return prisma.category.findUnique({
        where: { id },
    });
}


export async function update(id: number, nome: string, icone?: string){
  return prisma.category.update({
    where: {id},
    data: { nome, icone: icone ?? null},
  });
}


export async function delet(id: number){
    return prisma.category.delete({
        where: { id }
    });
}