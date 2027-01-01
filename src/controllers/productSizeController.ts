import type { Request, Response } from "express";
import * as productSizeService from "../services/productSizeService";

export async function list(req: Request, res: Response) {
    try {
        const productSize = await productSizeService.listAll()
        res.json(productSize)
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao listar tamanhos do produto" })
    }
}

export async function search(req: Request, res: Response) {
    try {
        const { id } = req.params
        const idNumero = Number(id);

        if (Number.isNaN(idNumero)) {
           return res.status(400).json({ mensagem: "O id precisa ser um número" })
        }

        const productSize = await productSizeService.findById(idNumero)

        if (!productSize) {
           return res.status(404).json({ mensagem: "Tamanho não encontrado" })
        }
        res.json(productSize)
    } catch (error) {
        console.error(error)
        res.status(500).json({ mensagem: "Erro ao buscar tamanho" })
    }
}

export async function create(req: Request, res: Response) {
    try{
        const {nome, preco, productId} = req.body;
        if(typeof nome !== "string" || !nome.trim()){
            return res.status(400).json({ mensagem: "O nome é obrigatório"})
        }

        if(!Number.isFinite(preco) || preco <= 0){
            return res.status(400).json({ mensagem: "O preço precisa ser um número maior que zero" })
        }

        if(!Number.isInteger(productId)){
            return res.status(400).json({ mensagem: "O productId precisa ser um número inteiro" });
        }

        const productSize = await productSizeService.create(nome, preco, productId)
        res.status(201).json(productSize)
    }catch(error){
        console.error(error)
        if (typeof error === "object" && error !== null && "code" in error && error.code === "P2003") {
            return res.status(400).json({ mensagem: "O produto informado não existe" });
        }
       res.status(500).json({ mensagem: "Erro ao criar tamanho nesse produto"})
    }
}

export async function update(req: Request, res: Response){
   try{
    const {id} = req.params;
    const {nome, preco, productId} = req.body;
    const idNumero = Number(id);

    if(Number.isNaN(idNumero)){
       return res.status(400).json({ mensagem: "O id do tamanho precisa ser um número" });
    }

    if(typeof nome !== "string" || !nome.trim()){
        return res.status(400).json({ mensagem: "O nome é obrigatório"});
    }

    if(!Number.isFinite(preco) || preco <= 0){
        return res.status(400).json({ mensagem: "O preço precisa ser um número maior que zero" });
    }

    if(!Number.isInteger(productId)){
        return res.status(400).json({ mensagem: "O productId precisa ser um número inteiro" });
    }

    const productSize = await productSizeService.update(idNumero ,nome, preco, productId);
    res.json(productSize);
   }catch(error){
     console.error(error);
     if (typeof error === "object" && error !== null && "code" in error && error.code === "P2003") {
        return res.status(400).json({ mensagem: "O produto informado não existe" });
    }
     res.status(500).json({ mensagem: "Erro ao atualizar o tamanho"});
   }
}

export async function  remove(req: Request, res: Response) {
     try{
       const {id} = req.params;
       const idNumero = Number(id);

       if(Number.isNaN(idNumero)){
         return res.status(400).json({ mensagem: "O id do tamanho precisa ser um número"});
       }

       await productSizeService.remove(idNumero);
       res.status(204).send();
     }catch(error){
        res.status(500).json({ mensagem: "Erro ao excluir o tamanho" });
     }
}