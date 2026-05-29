import { Component, OnInit } from '@angular/core';
import { IssuesService } from '../issues.service';
import { Issue } from '../issue';

@Component({
  selector: 'app-issue-list',
  templateUrl: './issue-list.component.html',
  styleUrls: ['./issue-list.component.css']
})
export class IssueListComponent  implements OnInit {

  issues : Issue[] = [];

  showReportIssue = false;

  selectedIssue : Issue | null = null;



  constructor(private issuesService: IssuesService) { }
  ngOnInit(): void {
    this.getIssues();
  }

  private getIssues() {
    this.issues = this.issuesService.getPendingIssues();
  }

  onCloseReport() {
    this.showReportIssue = false;
    this.getIssues();
  }

  onConfirm(confirm: boolean) {
    if(confirm && this.selectedIssue) {
      this.issuesService.completedIssue(this.selectedIssue);
      this.getIssues();
    }
    this.selectedIssue = null;
  }

}
