import { HttpClient } from '@angular/common/http';
import { Component, inject, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {

  public mensaje = "";
  public respuesta = signal("")
  

  http = inject(HttpClient);

  // constructor(private http2: HttpClient){}

  funConsultarIA(){
    this.http.post("https://api.openai.com/v1/chat/completions", {
      model: 'gpt-5',
      messages: [
        { role: "system", content: "Eres un asistente llamado AngularBot, atiende a mis cliente y ofrece los productos de la tienda (Laptop - 2599, Monitores - 1488) responde en menos de 20 palabras" },
        { role: "user", content: this.mensaje }
      ]
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer AQUI_PEGAR_SU_TOKEN_OPEN_AI'
      }
    }).subscribe(
      (res: any) => {
        console.log(res.choices[0].message.content)
        let resp = res.choices[0].message.content;
        this.respuesta.set(resp)
      },
      (error: any) => {
        console.log(error);
      }
    );
  }
}
