import type { Request, Response } from "express";
import * as productService from "../services/productService";

export async function list(req: Request, res: Response){
     try{
       const products = await productService.listAll();
       res.json(products);
     }catch(error){
       res.status(500).json({
        mensagem: "Erro ao listar produtos"
       })
     }
}

export async function search(req: Request, res: Response){
    try{
      const {id} = req.params;
      const idNumero = Number(id);
      if(Number.isNaN(idNumero)){
        return res.status(400).json({ mensagem: "Id é obrigatório"})
      }

      const product = await productService.findByID(idNumero)
      if(!product){
       return res.status(404).json({ mensagem: "Produto não encontrado" })
      }

      res.json(product);
      
    }catch(error){
        res.status(500).json({ mensagem: "Erro ao buscar produto" })
    }
}

export async function create(req: Request, res: Response){
   try{
    const {nome, categoryId, descricao} = req.body

     if(typeof nome !== "string" || !nome.trim()){
        return res.status(400).json({ mensagem: "O nome é obrigatório" });
     }
     
     if(!Number.isInteger(categoryId)){
      return res.status(400).json({ mensagem: "O categoryId precisa ser um número inteiro" });
     }
     const product = await productService.create(nome, categoryId, descricao)
    
     res.status(201).json(product)
   }catch(error){
    res.status(500).json({ mensagem: "Erro ao criar produto"})
    
   }
}

export async function update(req: Request, res: Response){
    try{
      const { id } = req.params;
      const { nome, categoryId, descricao } = req.body;
      const idNumero = Number(id);

      if(Number.isNaN(idNumero)){
        return res.status(400).json({ mensagem: "O id precisa ser um numero"})
      }

      if(typeof nome !== "string" || !nome.trim()){
        return res.status(400).json({ mensagem: "O nome é obrigatório" });
      }

      if(!Number.isInteger(categoryId)){
        return res.status(400).json({ mensagem: "O categoryId precisa ser um número inteiro" });
      }

      const product = await productService.update(idNumero ,nome, categoryId, descricao)
      res.json(product)
      
    }catch(error){
      res.status(500).json({ mensagem: "Erro ao atualizar produto"})
    }
  }


export async function remove(req: Request, res: Response){
   try{
    const { id } = req.params;
    const idNumero = Number(id)

    if(Number.isNaN(idNumero)){
      return res.status(400).json({ mensagem: "O id precisa ser um número" });
    }

    await productService.delet(idNumero);
    res.status(204).send();
   }catch(error){
     res.status(500).json({ mensagem: "Erro ao excluir produto" })
   }
}
