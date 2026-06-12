import { Routes } from '@angular/router';
import { Home } from '../components/home/home';
import { products } from '../components/products/products';
import { Erorr } from '../components/erorr/erorr';
import { MainLayout } from '../components/main-layout/main-layout';
import { MasterProducts } from '../components/master-products/master-products';
import { ProductDetails } from '../components/product-details/product-details';
import { Form } from '../components/form/form';
import { Login } from '../components/login/login';
import { SignUp } from '../components/sign-up/sign-up';
export const routes: Routes = [ 
   {path:'',component:MainLayout, children:[
    {path:'' , redirectTo:'home' , pathMatch:'full'},
    {path:'home' , component:Home},
    {path:'login' , component:Login},
    {path:'signup' , component:SignUp},
    {path:'master-product' , component:MasterProducts},
    {path:'form', component:Form},
    {path:'form/:id', component:Form},
    {path:'products',component:products},
    {path:'products/:id' , component:ProductDetails}
   ]},

    {path:'**',component:Erorr}
];
