import { Component, OnInit } from '@angular/core';
import { SecurityService } from '../services/security.service';
@Component({selector:'app-vulnerabilities',templateUrl:'./vulnerabilities.component.html',styleUrls:['./vulnerabilities.component.css']})
export class VulnerabilitiesComponent implements OnInit {
  vulnerabilities:any[]=[]; loading=true; error:string|null=null;
  constructor(private securityService:SecurityService){}
  ngOnInit(): void {
    this.securityService.getVulnerabilities().subscribe({
      next:(data:any)=>{ if(Array.isArray(data)) this.vulnerabilities=data; else if(data.items) this.vulnerabilities=data.items; else if(data.vulnerabilities) this.vulnerabilities=data.vulnerabilities; else this.vulnerabilities=[data]; this.loading=false },
      error:(err)=>{ console.error(err); this.error='Error al obtener vulnerabilidades desde la API'; this.loading=false }
    });
  }
}
