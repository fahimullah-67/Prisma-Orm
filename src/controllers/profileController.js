import prisma from "../../prismaClient.js";

const CreateProfile = async (req, res) => {
    try {
        const {bio, avatar, userid} = req.body;

    const userExist= await prisma.user.findUnique({
        where:{
            id:userid
        }
    })

    if(!userExist){
         return res.status(400).json({
                success: false,
                message: "User not exists.",
                ID: id
            })
    }

    const profile = await prisma.profile.create({
        data:{
            bio,
            avatar,
            user: {
                connect:{
                    id:userid
                }
            }
        }
    })
    

    // console.log("profile Data: ", profile);
    

    res.status(201).json({
            success: true,
            message: "User Profile Create Successfully",
            profile
        });

    } catch (error) {
        
        res.status(500).json({
            success: false,
            message: error.message
        });
        
    }
}


const GetProfile = async (req, res) => {
    try{
    const profileId = parseInt(req.params.id);

    const profileExist = await prisma.profile.findUnique({
        where:{
            id: profileId
        },
        include: {
        user: true
    }
    })

    
    if(!profileExist){
        return res.status(400).json({
                success: false,
                message: "Profile not exists.",
                ID: profileId
            })
    }

    delete profileExist.user.password;

    res.status(201).json({
            success: true,
            message: "Profile get Successfully",
            profile: profileExist
        });
    } catch (error) {
        
        res.status(500).json({
            success: false,
            message: error.message
        });
        
    }
}


const updateProfile = async (req, res) => {
    try{

    const profileId = req.params.id;
        console.log("Profile id", profileId);
        
    const { bio, avatar } = req.body;

    const profileExist = await prisma.profile.findUnique({
        where:{
            id: Number(profileId)
        }
    })

    const updated = await prisma.profile.update({
        where:{
            id: Number(profileId)
        },
        data:{
            bio,
            avatar
        }
    })

    res.status(201).json({
            success: true,
            message: "Profile Updated Successfully",
            profile: updated
        });
    } catch (error) {
        
        res.status(500).json({
            success: false,
            message: error.message
        });
        
    }
}


export { CreateProfile, GetProfile, updateProfile }