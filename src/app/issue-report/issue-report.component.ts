import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Issue } from '../issue';
import { IssuesService } from '../issues.service';


interface IssueForm {
  title: FormControl<string>;
  description: FormControl<string>;
  priority: FormControl<string>;
  type: FormControl<string>;
}

@Component({
  selector: 'app-issue-report',
  templateUrl: './issue-report.component.html',
  styleUrls: ['./issue-report.component.css']
})
export class IssueReportComponent implements OnInit {


  @Output() formClose = new EventEmitter<void>();

  suggestions : Issue[] = [];


   issueForm = new FormGroup<IssueForm>({
    title: new FormControl('', { nonNullable: true, validators: Validators.required }),
    description: new FormControl('', { nonNullable: true }),
    priority: new FormControl('', { nonNullable: true, validators: Validators.required }),
    type: new FormControl('', { nonNullable: true, validators: Validators.required })
  });

  constructor(private issuesService: IssuesService) {}

  ngOnInit(): void {

    this.issueForm.controls.title.valueChanges.subscribe(value => {
      this.suggestions = this.issuesService.getSuggestions(value);
    });

  }


  addIssue() {
    if( this.issueForm && this.issueForm.invalid) {
      this.issueForm.markAllAsTouched();
      return;
    }
    this.issuesService.addIssue(this.issueForm.getRawValue() as Issue);
    this.formClose.emit();
  }




}
