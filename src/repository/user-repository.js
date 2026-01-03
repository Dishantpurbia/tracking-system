const {User} = require(`../models`);
const crudRepository = require(`./crud-repository`);

class UserRepository extends crudRepository{
    constructor(){
        super(User)
    }

    async findByEmail(email){
        const response = await this.model.findOne({email});
        return response;
    };

    async findByPhone(phone) {
        const response = await this.model.findOne({phone});
        return response;
    }
};

module.exports = UserRepository;