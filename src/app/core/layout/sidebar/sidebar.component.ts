import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-sidebar',
  imports: [ CommonModule, RouterLinkActive, RouterLinkWithHref],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
 
  menu = [
    {icon: '../../../../assets/images/statistics.png', label: 'Dashboard' , url: '/tasks'},
    {icon: '../../../../assets/images/done.png', label: 'Tasks', url: '#'},
    {icon: '../../../../assets/images/calendar.png', label: 'Calendar' , url: '#'},
    {icon: '../../../../assets/images/analytics.png', label: 'Analytics' , url: '/analytics'},
    {icon: '../../../../assets/images/team.png', label: 'Team' , url: '#'},
    {icon: '../../../../assets/images/settings.png', label: 'Settings' , url: '#'}
  ]



}
