import { Router } from "express";
import { issuesController } from "./issues.controller.js";
import { OPERATOR_ROLE } from "../../types/index.js";
import auth from "../../middleware/auth.js";
import datadecider from "../../middleware/datadecider.js";
import deleteownerdecider from "../../middleware/deleteownerdecider.js";



const router = Router();

router.post("/",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),issuesController.createIssues);

router.get("/", issuesController.getIssues);

router.get("/:id", issuesController.getSingleissue);

router.patch("/:id",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),datadecider,issuesController.updateIssue);

router.delete("/:id",auth(OPERATOR_ROLE.contributor,OPERATOR_ROLE.maintainer),deleteownerdecider,issuesController.deleteIssue);



export const issuesRoute = router;