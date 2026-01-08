import dotenv from "dotenv"
dotenv.config()

export const auth = (req, res, next) => {
    const key = req.headers["key"]
   
    if(!key || key !== process.env.KEY){
        return res.status(401).json({
            error: "Unauthorized"
        })
    }

    next()
}