import { Routes } from '@angular/router';
import { BudgetDetails } from './pages/budget-details/budget-details';
import { Home } from './pages/home/home';
import { CreateAccount } from './pages/create-account/create-account';

export const routes: Routes = [
	{
		// url = '' ? redirect to the home
		path: '',
		pathMatch: 'full',
		redirectTo : 'home'
	},
	{
		path: 'home',
		component : Home
	},
	{
		path : 'details/:id',
		component : BudgetDetails
	}, 	
	{
		path: 'create-account',
		component : CreateAccount
	}
];
