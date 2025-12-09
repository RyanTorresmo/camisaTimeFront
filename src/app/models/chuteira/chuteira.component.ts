import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChuteiraService } from '../../services/chuteira.service';
import { chuteira } from '../../interface/chuteira';

@Component({
  selector: 'app-chuteira',
  templateUrl: './chuteira.component.html',
  styleUrl: './chuteira.component.css',
  standalone: false
})
export class ChuteiraComponent implements OnInit {

  form!: FormGroup;
  chuteiras: chuteira[] = [];
  editMode = false;
  selectedId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private chuteiraService: ChuteiraService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
  nome: ['', Validators.required],
  marca: ['', Validators.required],
  preco: ['', Validators.required],
  cor: [''],
  tamanho: ['', Validators.required]
});



    this.loadChuteiras();
  }

  loadChuteiras() {
    this.chuteiraService.getAll().subscribe(data => {
      this.chuteiras = data;
    });
  }

  save() {
    if (this.form.invalid) return;

    const chuteira: chuteira = this.form.value;

    if (this.editMode && this.selectedId) {
      this.chuteiraService.update(this.selectedId, chuteira).subscribe(() => {
        this.resetForm();
        this.loadChuteiras();
      });
    } else {
      this.chuteiraService.create(chuteira).subscribe(() => {
        this.resetForm();
        this.loadChuteiras();
      });
    }
  }

  edit(item: chuteira) {
    this.editMode = true;
    this.selectedId = item._id!;
    this.form.patchValue(item);
  }

  delete(id: string) {
    if (confirm('Deseja remover esta chuteira?')) {
      this.chuteiraService.delete(id).subscribe(() => {
        this.loadChuteiras();
      });
    }
  }

  resetForm() {
    this.editMode = false;
    this.selectedId = null;
    this.form.reset();
  }
}
