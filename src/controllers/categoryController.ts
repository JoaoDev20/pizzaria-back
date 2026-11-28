import type { Request, Response } from "express";
import * as categoryService from "../services/categoryService";



export async function listar(req: Request, res: Response){
    try{
      const category = await categoryService.listarTodas();
      res.json(category);
    }catch (error){
      res.json(500).json({ mensagem: "Erro ao listar cateogrias" });
    }
}

export async function criar(req: Request, res: Response){
    
     try{
        const { nome, icone } = req.body;
       if(!nome){
        return res.status(400).json({ mensagem: "O nome é obrigatório"});
    }
       const category = await categoryService.criar(nome, icone);
       res.status(201).json(category);
     }catch(error){
       res.status(500).json({ mensagem: "Erro ao criar categoria" });
     }
}


export async function buscar(req: Request, res:  Response){
  try{
    const {id} = req.params;
    const idNumero = Number(id)
    if(Number.isNaN(idNumero)){
      return res.status(400).json({ mensagem: "O id é obrigatório" });
    }

    const category = await categoryService.buscarPorId(idNumero);
    if (!category) {
      return res.status(404).json({ mensagem: "Categoria não encontrada" });
    }
    res.json(category);
    
  }catch (error){
    res.status(500).json({ mensagem: "Erro ao buscar id" });
  }
}


export async function atualizar(req: Request, res: Response){
  try{
    const {id} = req.params
    const {nome, icone} = req.body;
    const idNumero = Number(id);
   if(Number.isNaN(idNumero)){
    return res.status(400).json({ mensagem: "O id precisa ser um número" })
   }

   if(!nome){
    return res.status(400).json({ mensagem: "O nome é obrigatório" })
   }
    const category = await categoryService.atualizar(idNumero, nome, icone);
  
    res.json(category);

  }catch(error){
    res.status(500).json( {mensagem: "Erro ao atualizar categoria"})
  }
}

export async function excluir(req: Request, res: Response){
    try{
      const {id} = req.params;
      const idNumero = Number(id);

      if(Number.isNaN(idNumero)){
        return res.status(400).json({ mensagem: "O id precisa ser um número" })
      }
      await categoryService.excluir(idNumero);

      res.status(204).send();

    }catch(error){
      res.status(500).json( {mensagem: "Erro ao excluir categoria"})
    }
} 