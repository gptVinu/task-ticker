const Joi = require('joi');

const registerSchema = Joi.object({
    name : Joi.string().min(2).max(25).required(),
    email : Joi.string().email().required(),
    password : Joi.string().min(6).required()
});

const loginSchema = Joi.object({
    email : Joi.string().email().required(),
    password : Joi.string().min(6).required()
});

const taskSchema = Joi.object({
    title : Joi.string().min(1).max(100).required(),
    description : Joi.string().allow('',null),
    status : Joi.string().valid('pending', 'in-progress', 'completed').default('pending'),
    completed : Joi.boolean()
});

const updateProfileSchema = Joi.object({
    name : Joi.string().min(2).max(25).required(),
    email : Joi.string().email().required()
});

const updatePasswordSchema = Joi.object({
    currentPassword : Joi.string().required(),
    newPassword : Joi.string().min(6).required()
});

module.exports =  {
    registerSchema,
    loginSchema,
    taskSchema,
    updateProfileSchema,
    updatePasswordSchema
};
