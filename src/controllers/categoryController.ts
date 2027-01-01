import type { Request, Response } from "express";
import * as categoryService from "../services/categoryService";



export async function list(req: Request, res: Response){
    try{
      const category = await categoryService.listAll();
      res.json(category);
    }catch (error){
      res.json(500).json({ mensagem: "Erro ao listar cateogrias" });
    }
}

export async function create(req: Request, res: Response){
    
     try{
        const { nome, icone } = req.body;
       if(!nome){
        return res.status(400).json({ mensagem: "O nome é obrigatório"});
    }
       const category = await categoryService.create(nome, icone);
       res.status(201).json(category);
     }catch(error){
       res.status(500).json({ mensagem: "Erro ao criar categoria" });
     }
}


export async function search(req: Request, res:  Response){
  try{
    const {id} = req.params;
    const idNumber = Number(id)
    if(Number.isNaN(idNumber)){
      return res.status(400).json({ mensagem: "O id é obrigatório" });
    }

    const category = await categoryService.findByID(idNumber);
    if (!category) {
      return res.status(404).json({ mensagem: "Categoria não encontrada" });
    }
    res.json(category);
    
  }catch (error){
    res.status(500).json({ mensagem: "Erro ao buscar id" });
  }
}


export async function update(req: Request, res: Response){
  try{
    const {id} = req.params
    const {nome, icone} = req.body;
    const idNumber = Number(id);
   if(Number.isNaN(idNumber)){
    return res.status(400).json({ mensagem: "O id precisa ser um número" })
   }

   if(!nome){
    return res.status(400).json({ mensagem: "O nome é obrigatório" })
   }
    const category = await categoryService.update(idNumber, nome, icone);
  
    res.json(category);

  }catch(error){
    res.status(500).json( {mensagem: "Erro ao atualizar categoria"})
  }
}

export async function remove(req: Request, res: Response){
    try{
      const {id} = req.params;
      const idNumber = Number(id);

      if(Number.isNaN(idNumber)){
        return res.status(400).json({ mensagem: "O id precisa ser um número" })
      }
      await categoryService.delet(idNumber);

      res.status(204).send();

    }catch(error){
      res.status(500).json( {mensagem: "Erro ao excluir categoria"})
    }
} 