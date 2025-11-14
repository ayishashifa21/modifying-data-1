const express = require('express');
const mongoose = require('mongoose');
const Ivent = require('../models/inventSchema');

const router = express.Router();

//CREATE
router.post('/', async (req,res) => {
    try {
        const invent = await Ivent.create(req.body);
        res.status(201).json(invent);
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

//READ (by all)
router.get('/', async (req,res) => {
    try {
        const invent = await Ivent.find();
        if(!invent) return res.status(404).json({ error : 'No items found'});
        res.status(200).json(invent);
    } catch(err){
        res.status(500).json({ error : err.message});
    }
});

//READ(by id)
router.get('/:id', async (req,res) => {
    try{
        const invent = await Invent.findById(req.params.id);
        if(!invent) return res.status(404).json({ error : 'Item not found'});
        res.status(200).json(invent);
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

//UPDATE
router.put('/:id', async (req,res) => {
    try{
        const invent = await Ivent.findByIdAndUpdate(req.params.id, req.body, { new : true  });
        if(!invent) return res.status(404).json({ error : 'Item not found'});
        res.status(200).json(invent);
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

//DELETE
router.delete('/:id', async (req,res) => {
    try{
        const invent = await Ivent.findByIdAndDelete(req.params.id);
        if(!invent) return res.status(404).json({ error : 'Item not found'});
        res.status(200).json({ message : 'Item deleted successfully'});
    } catch(err){
        res.status(400).json({ error : err.message});
    }
});

module.exports = router;