import { getConnection } from "../database/database";  // Asegúrate de importar la función getConnection

const getLanguages = async (req, res) => {
    try {
        const connection = await getConnection();
        const result = await connection.query("SELECT id, name, programmers FROM language");
        res.json(result);
    } catch (error) {
        res.status(500)
        res.json({ error: "Hubo un error al conectar con la base de datos." });
    }
};

const addLanguage = async (req, res) => {
    try {
        console.log(req.body);
        const connection = await getConnection();
        res.json("addLanguage");

    } catch (error) {
        res.status(500);
        res.send(error.message);

    }
    
};

export const methods = {
    getLanguages,
    addLanguage
};

