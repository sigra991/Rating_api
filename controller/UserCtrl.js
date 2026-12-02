import prisma from "../config/prisma.js";
import bcrypt  from "bcrypt"

export const Userget = async (req,res) => {
     try {
        const users = await prisma.user.findMany();
     return  res.status(200).json({users})
        
    } catch (error) {
        console.error(error); 
       return res.status(500).json({
            message: "Internal server error"
        });
    }
}

//post user 
export const AddUser = async (req,res) => {
    const {username,name,password,role}= req.body
    try {
           if (!username || !password || !name) {
        return res.status(400).json({
            message: "Username, name, dan password wajib diisi"
        });
    }
        const user = await prisma.user.findUnique({
            where:{
                username
            }
        })
        if (user) {
            return res.status(400).json({
                message:"User sudah terdaftar"
            })
        }
        const passwordhash =await bcrypt.hash(password,10)
        const createUser = await prisma.user.create({
            data:{
                name,
                username,
                password:passwordhash,
                role: role ? role : "CUSTOMER"
            }
        })
        return res.status(201).json({
            message:"User created",
        })

    } catch (error) {
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

export const LoginUser = async (req, res) => {
    const { username, password } = req.body ;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username dan password wajib diisi"
        });
    }

    try {
        const user = await prisma.user.findUnique({
            where: {
                username
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User belum terdaftar"
            });
        }

        // Cek kecocokan password
        const matchPasswd = await bcrypt.compare(password, user.password);

        if (!matchPasswd) {
            return res.status(401).json({
                message: "Password salah"
            });
        }

        return res.status(200).json({
            message: "Login berhasil",
            user: {
                username: user.username,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }    
}
