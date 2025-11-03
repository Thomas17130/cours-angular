import { Component } from '@angular/core';
import { VilleComponent } from "../../components/ville-component/ville-component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pays',
  imports: [VilleComponent, FormsModule],
  templateUrl: './pays-component.html',
  styleUrl: './pays-component.css'
})
export class PaysComponent {
  villes = ['Marseille', 'Lyon', 'Paris']
  // modifierVille(i: number, v: string) {
  //   this.villes[i] = v
  // }
}
