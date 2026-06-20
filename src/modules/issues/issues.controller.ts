import type { Request, Response } from "express";
import { issuesService } from "./issues.service.js";
// import { pool } from "../../db";

const createIssues = async (req: Request, res: Response) => {
  try {
    const { title, description, type } = req.body;

    if (!title || !description || !type) {
      res.status(400).json({
        success: false,
        message: "title, description, and type are required",
      });
      return;
    }

    const reporter_id = req.user?.id;
    const result = await issuesService.createIssuesintoDB({
      title,
      description,
      type,
      reporter_id,
    });

    res.status(201).json({
      success: true,
      message: "Issue created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getIssues = async(req:Request, res: Response) =>{
     try {

        const { sort, type, status } = req.query as {
        sort?: string;
        type?: string;
        status?: string;
    };
   
   const result = await issuesService.getissuesfromdb(
    sort as string,
    type as string,
    status as string
);

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No issues found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Issues retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error instanceof Error ? error.message : error,
    });
  }
}


const getSingleissue = async(req:Request, res: Response) =>{
  const {id} = req.params;
     try {
   
    const result = await issuesService.getsingleissuefromDB(id as string);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Issue not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Issues retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error instanceof Error ? error.message : error,
    });
  }
}


const updateIssue= async(req:Request, res: Response) =>{
  const {id} = req.params;
  const {title, description, type}= req.body;
     try {

      const result = await issuesService.updateissuefromDB({
        id,
        title,
        description,
        type

      });

        if (!result) {
      return res.status(404).json({
        success: false,
        message: "Issue not found!",
      });
    }

     res.status(200).json({
      success: true,
      message: "Issues updated successfully",
      data: result,
    });
   
   
  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error instanceof Error ? error.message : error,
    });
    
  }
}


const deleteIssue= async(req:Request, res: Response) =>{
  const {id} = req.params;
  // const {title, description, type}= req.body;
     try {

      const result = await issuesService.deleteissuesfromDB(id as string);

        if (!result) {
      return res.status(404).json({
        success: false,
        message: "Issue not found!",
      });
    }

     res.status(200).json({
      success: true,
      message: "Issues deleted successfully",
     
    });
   
   
  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error instanceof Error ? error.message : error,
    });
    
  }
}



export const issuesController = {
  createIssues,
  getIssues,
  getSingleissue,
  updateIssue,
  deleteIssue
  
};