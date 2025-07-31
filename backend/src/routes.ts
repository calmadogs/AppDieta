import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply,
} from "fastify";
import {CreateNutritionController} from './controllers/CreateNutritionController'

export async function routes(  fastify: FastifyInstance,  options: FastifyPluginOptions) {
    
  fastify.get("/teste", (request: FastifyRequest, reply: FastifyReply) => {
    
    let responseText =
      '```json\n{\n  "nome": "Junior",\n  "sexo": "masculino",\n  "idade": 25,\n  "altura": 1.70,\n  "peso": 85,\n  "objetivo": "Hipertrofia",\n  "refeicoes": [\n    {\n      "horario": "7:00",\n      "nome": "Cafe da manha",\n      "alimentos": [\n        "300g de Aveia",\n        "200ml de leite desnatado",\n        "1 banana",\n        "2 colheres de sopa de pasta de amendoim"\n      ]\n    },\n    {\n      "horario": "10:00",\n      "nome": "Lanche da manha",\n      "alimentos": [\n        "150g de iogurte grego",\n        "50g de frutas secas (castanhas, nozes)"\n      ]\n    },\n    {\n      "horario": "13:00",\n      "nome": "Almoco",\n      "alimentos": [\n        "200g de frango grelhado",\n        "150g de arroz integral",\n        "200g de batata doce",\n        "Salada verde a vontade"\n      ]\n    },\n    {\n      "horario": "16:00",\n      "nome": "Lanche da tarde",\n      "alimentos": [\n        "2 fatias de pão integral",\n        "100g de peito de peru",\n        "1 tomate"\n      ]\n    },\n    {\n      "horario": "19:00",\n      "nome": "Jantar",\n      "alimentos": [\n        "150g de peixe grelhado",\n        "100g de brócolis",\n        "100g de quinoa"\n      ]\n    },\n    {\n      "horario": "21:00",\n      "nome": "Lanche antes de dormir",\n      "alimentos": [\n        "Caseina 30g (ou outro suplemento proteico de absorção lenta)"\n      ]\n    }\n  ],\n  "suplementos": [\n    "Whey Protein",\n    "Creatina",\n    "BCAA"\n  ]\n}\n```';

      try{
        // extrair o JSON

        let jsonString = responseText.replace(/```\w*\n/g, '').replace(/\n```/g,'').trim();

        let jsonObject = JSON.parse(jsonString)

          return reply.send({data:jsonObject})

      }catch{
        console.log(err)
      }

    reply.send({ ok: true });
  });


  fastify.post("/create", async (request: FastifyRequest, reply: FastifyReply) =>{
    return new CreateNutritionController().handle(request,reply)
  })
}
