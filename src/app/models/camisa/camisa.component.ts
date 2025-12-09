import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CamisaService } from '../../services/camisa.service';
import { camisa } from '../../interface/camisa';

@Component({
  selector: 'app-camisa',
  templateUrl: './camisa.component.html',
  styleUrl: './camisa.component.css',
  standalone: false
})
export class CamisaComponent implements OnInit {

  form!: FormGroup;
  camisas: camisa[] = [];
  editMode = false;
  selectedId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private camisaService: CamisaService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      time: ['', [Validators.required, Validators.minLength(2)]],
      preco: ['', [Validators.required]],
      tamanho: ['', [Validators.required]],
      cor: ['', [Validators.required]],
      descricao: ['']
    });

    this.loadCamisas();
  }

  loadCamisas() {
    this.camisaService.getAll().subscribe(data => {
      this.camisas = data;
    });
  }

  save() {
    if (this.form.invalid) return;

    const camisa: camisa = this.form.value;

    if (this.editMode && this.selectedId) {
      this.camisaService.update(this.selectedId, camisa).subscribe(() => {
        this.resetForm();
        this.loadCamisas();
      });
    } else {
      this.camisaService.create(camisa).subscribe(() => {
        this.resetForm();
        this.loadCamisas();
      });
    }
  }

  edit(item: camisa) {
    this.editMode = true;
    this.selectedId = item._id!;
    this.form.patchValue(item);
  }

  delete(id: string) {
    if (confirm('Deseja remover esta camisa?')) {
      this.camisaService.delete(id).subscribe(() => {
        this.loadCamisas();
      });
    }
  }

  resetForm() {
    this.editMode = false;
    this.selectedId = null;
    this.form.reset();
  }
}
