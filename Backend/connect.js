import mongoose from "mongoose";
const connect = () => {
    try {
        const connect =  mongoose.connect("mongodb://localhost:27017/Cargo");
        console.log("connected successfully");
        return connect;
    }
    catch (error) {
        console.log(error);
    }
}
export default connect;
connect();