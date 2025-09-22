import {connect, disconnect} from "mongoose"

const connectDatabase = async() =>{
    try {
        await connect(process.env.MONGODB_URL!);
    } catch (error) {
        console.log(error)
        throw new Error("DB not connected")
    }
}

const disonnectDatabase = async() =>{
    try {
        await disconnect()
    } catch (error) {
        console.log(error)
        throw new Error("Cannot disconnect DB")
    }
}

export {connectDatabase, disonnectDatabase}