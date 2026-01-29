import UserModel from '../Model/userModel.js'; 
export const createUserController = async (req, res) => {
    // niki mmmm
    try {

        const { name, email, password } = req.body;
        const response = await UserModel.createUser({ name, email, password });
        res.status(201).json({  
              message: "User has been created",
              userId: response,
    })
    } 
    catch (error) {
        res.status(500).json({ error: err.message  });
    }
}
export const getUsersController = async (req, res) => {
    try{
        const data = await UserModel.getAllUsersModel();
        res.json(data)
    }
    catch(error){
        res.status(500).json({ error: error.message })

    }

}
export const updateUserPasswordController = async (req,res) => {
    try{
        const {id} = req.params;
        const {password} = req.body;
        const updatePassword = await UserModel.updateUserPasswordModel(req.params.id, {password});
        if(!updatePassword){
            res.json({message: "User not found"});
        }
        else{
            res.status(200).json({message: "Password updated successfully"});
        }
    }
    catch(err){
        res.status(500).json({error: err.message})
    }
}

export const deleteUserModelController = async (req,res) => {
    try{
        const {id} = req.params;
        const delteUser = await UserModel.deleteUserModel(req.params.id);
        if(!delteUser){
            res.json({message: "User not found"});
        }
        else{
            res.status(200).json({message: "User deleted successfully"});
        }
    }
    catch(err){
        res.status(500).json({error: err.message})
    }
}