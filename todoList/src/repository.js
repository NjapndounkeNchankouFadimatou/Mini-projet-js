const fs = require('fs').promises
const path = require('path')
const {parseRequest} = require('./utils');
const validate = require('./validation')

const chemin = path.join(__dirname, "..", "data", "tasks.json");

async function ReadFile() {
    try {
        chemin = path.join(__dirname, "..", "data", "tasks.json");
        const FileToRead = await fs.readFile(chemin, 'utf-8');
        const ParseFile = JSON.parse(FileToRead);
        return ParseFile;
    }
    catch (error) {
        console.log("Une erreur c'est produite : ", error);
    }
}

async function AllTask() {
    try {
        const files = await readFile();
        return files;
    }
    catch (error) {
        console.log("Une erreur c'est produite lors de l'affichage : ", error);
    }
}

async function TaskById(id) {
    try {
        const files = await readFile();
        const task = files.findId(t => t.id === id);
        return task;
    }
    catch (error) {
        console.log("Une erreur c'est produite lors de l'affichage : ", error);
    }
}
// query retourne un object {eg: status : value}
async function taskByStatus(req) {
    try {
        const files = await readFile();
        const reqUrl = parseRequest(req);
        if (!reqUrl.query.status) {
            return null;
        }
        const filteredTask = files.filter(t => Number(reqUrl.query.status) === t.status);
        return filteredTask
    }
    catch (error) {
        console.log("Une erreur c'est produite lors de la recherche : ", error);
    }
}


async function TasksByPriority(req) {
    try {
        const files = await readFile();
        const reqUrl = parseRequest(req);
        if (!reqUrl.query.priority) {
            return null;
        }
        const filteredTask = files.filter(t => Number(reqUrl.query.priority) === t.priority);
        return filteredTask
    }
    catch (error) {
        console.log("Une erreur c'est produite lors de la recherche : ", error);
    }
}

async function createTask(info) {
    try {
        const files = await readFile();
        const autoId = Math.max(0, ...files.map(p => p.id)) + 1
        const newTask = {
            id: autoId,
            ...info,
            createdAt: new Date().toISOString()
        }

        if(!validate.validateTask(newTask)){
            return null
        }

        files.push(newTask);
        await fs.writeFile(chemin, JSON.stringify(files, null, 2), 'utf-8');
        return newTask;
    } catch (error) {
        console.log("Une erreur c'est produite lors de la creation : ", error);
    }
}

async function UpdateTask(id, info) {
    try {
        const files = await readFile();
        const idToUpd = TaskById(id);
        if (!idToUpd) {
            console.error(`Tache introuvable!!`);
        }

        const index = files.find(p => p.id === id)
       // const updatedTask
        files = {
            ...index,
            ...info
        }
        //files[index] = updatedTask;
        await fs.writeFile(chemin, JSON.stringify(files, null, 2), 'utf-8');
        return updatedTask;
    } catch (error) {
        console.log("Une erreur c'est produite lors de la mise a jour : ", error);
    }
}

async function DeleteTask(id) {
    const tasks = []
    try {
        const files = await readFile();
        const idToDel = TaskById(id);
        if (!idToDel) {
            console.error(`Tache introuvable!!`);
        }
        const newFiles = files.filter(p => p.id !== id);

        if (files.length !== newFiles.length) {
            await fs.writeFile(chemin, JSON.stringify(files, null, 2), 'utf-8');
            return true;
        }
    } catch (error) {
        console.log("Une erreur c'est produite lors de la suppression: ", error);
    }
}

module.exports = {DeleteTask, UpdateTask, createTask, AllTask,TaskById, TasksByPriority, taskByStatus}

