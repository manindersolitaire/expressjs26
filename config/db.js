import mongoose from 'mongoose'

const connectDB =  async()=>{
    await mongoose.connect(`mongodb://manindersolitaire_db_user:mynameismaninder@ac-jcgg5pu-shard-00-00.om0jtuq.mongodb.net:27017,ac-jcgg5pu-shard-00-01.om0jtuq.mongodb.net:27017,ac-jcgg5pu-shard-00-02.om0jtuq.mongodb.net:27017/?ssl=true&replicaSet=atlas-sqjnpu-shard-0&authSource=admin`)
    console.log(`DB connected..`)
}

export default connectDB