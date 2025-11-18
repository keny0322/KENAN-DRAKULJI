import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Event, Post, Business, NewsItem, TransportLinija, TaxiSluzba, WasteSchedule } from '../models/data.models';

@Injectable({ providedIn: 'root' })
export class DataService {

  getEvents(): Observable<Event[]> {
    return of([
      { id: '1', title: 'Koncert na Trgu', description: 'Večernji koncert lokalnih bendova.', date: '25.12.2024, 20:00h', imageUrl: 'https://picsum.photos/400/200?random=3' },
      { id: '2', title: 'Novogodišnji Bazar', description: 'Prodaja ručnih radova i domaćih proizvoda.', date: '28.12.2024, 10:00h', imageUrl: 'https://picsum.photos/400/200?random=4' },
      { id: '3', title: 'Predstava u BNP', description: 'Izvedba klasične drame "Tvrđava".', date: '22.12.2024, 19:30h', imageUrl: 'https://picsum.photos/400/200?random=5' },
    ]);
  }

  getPosts(): Observable<Post[]> {
    return of([
      { id: '1', userId: 'user1', neighborhood: 'Mokušnice', content: 'Da li neko zna dobrog majstora za veš mašine u naselju Mokušnice?', timestamp: Date.now() - 7200000 },
      { id: '2', userId: 'user2', neighborhood: 'Crkvice', content: 'Izgubljen pas, mali crni mješanac, odaziva se na ime Žućo. Posljednji put viđen kod škole na Crkvicama.', timestamp: Date.now() - 18000000 },
    ]);
  }
  
  getBusinesses(): Observable<Business[]> {
    return of([
      {
        "id": "43-01-0102-16",
        "name": "Društvo za proizvodnju, promet, usluge i ugostiteljstvo EVROPA GROUP d.o.o. Zenica",
        "category": "Ugostiteljstvo",
        "address": "Zenica, Zenica, Ul. Bulevar Kulina bana broj 28/A",
        "shortName": "EVROPA GROUP d.o.o. Zenica",
        "registrationDate": "2016-02-23",
        "phone": "032 111 222",
        "email": "info@evropagroup.ba",
        "website": "https://evropagroup.ba"
      },
      {
        "id": "43-01-0496-08",
        "name": "Društvo za trgovinu, proizvodnju, finansijsko-ekonomski inžinjering i zastupništvo \"ITC\" Zenica d.o.o.",
        "category": "Trgovina",
        "address": "Zenica, Zenica, ul. Zmaja od Bosne bb (Poduzetnička zona 1)",
        "shortName": "\"ITC\" Zenica d.o.o.",
        "registrationDate": "2016-02-23",
         "phone": "032 333 444"
      },
      {
        "id": "43-01-0101-16",
        "name": "Proizvodno, prometno i uslužno društvo \"TERMOINTEL\" d.o.o. Zenica",
        "category": "Proizvodnja",
        "address": "Zenica, Zenica, Ul. Uzunovića put broj 6",
        "shortName": "\"TERMOINTEL\" d.o.o. Zenica",
        "registrationDate": "2016-02-23"
      },
      {
        "id": "43-01-0409-08",
        "name": "Trgovačko proizvodno i uslužno društvo \"PERO\" Zenica d.o.o.",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Sarajevska broj 97",
        "shortName": "\"PERO\" Zenica d.o.o.",
        "registrationDate": "2016-02-22",
        "phone": "032 555 666",
        "website": "https://pero.ba"
      },
      {
        "id": "43-01-0489-09",
        "name": "Prometno društvo \"CEK\" d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Ul. Sarajevska br. 51",
        "shortName": "\"CEK\" d.o.o. Zenica",
        "registrationDate": "2016-02-19"
      },
      {
        "id": "43-01-0100-16",
        "name": "Društvo za trgovinu i usluge TRGOMONTING d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Lukovo polje 24A",
        "shortName": "TRGOMONTING d.o.o. Zenica",
        "registrationDate": "2016-02-19",
        "phone": "032 777 888"
      },
      {
        "id": "43-01-0247-09",
        "name": "Društvo za trgovinu i usluge \"DILAVER COMPANY\" d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Tetovska 497 A",
        "shortName": "\"DILAVER COMPANY\" d.o.o. Zenica",
        "registrationDate": "2016-02-17"
      },
      {
        "id": "43-05-0024-14",
        "name": "Javna ustanova Centar za djecu i odrasle osobe s posebnim potrebama Zeničko-dobojskog kantona",
        "category": "Obrazovanje i institucije",
        "address": "Zenica, Zenica, ulica Saliha Cakana Mulalića broj 5",
        "shortName": "Centar za osobe s posebnim potrebama",
        "registrationDate": "2016-02-12"
      },
      {
        "id": "43-01-0094-16",
        "name": "Prometno uslužno društvo \"BONDENO\" Zenica d.o.o.",
        "category": "Trgovina",
        "address": "Zenica, Zenica, ul. Branilaca Bosne bb",
        "shortName": "\"BONDENO\" Zenica d.o.o.",
        "registrationDate": "2016-02-12",
        "phone": "032 999 000"
      },
      {
        "id": "43-01-0332-10",
        "name": "\"AUTOCENTAR BEGANOVIĆ\" Zanatsko-trgovinsko-ugostiteljsko društvo d.o.o. Zenica",
        "category": "Auto-moto",
        "address": "Zenica, Zenica, Vrandučka br. 57",
        "shortName": "\"AUTOCENTAR BEGANOVIĆ\" d.o.o. Zenica",
        "registrationDate": "2016-02-10",
        "email": "kontakt@ac-beganovic.ba",
        "website": "https://ac-beganovic.ba",
        "phone": "032 123 123"
      },
      {
        "id": "43-01-0177-15",
        "name": "Društvo za promet i usluge \"NET\" d.o.o. Zenica",
        "category": "Usluge",
        "address": "Zenica, Zenica, Ul. Mejdandžik broj 6",
        "shortName": "\"NET\" d.o.o. Zenica",
        "registrationDate": "2016-02-08"
      },
      {
        "id": "43-01-0485-08",
        "name": "Privredno društvo za proizvodnju, usluge i trgovinu \"MULTITEH-INŽENJERING\" d.o.o. Zenica",
        "category": "Inžinjering",
        "address": "Zenica, Zenica, Ul. Envera Čerkeza broj 2.",
        "shortName": "\"MULTITEH-INŽENJERING\" d.o.o. Zenica",
        "registrationDate": "2016-02-03",
        "phone": "032 234 234"
      },
      {
        "id": "43-01-0028-16",
        "name": "Društvo za trgovinu i usluge TRANGE FRANGE d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, ulica Fra Ivana Jukića broj 1",
        "shortName": "TRANGE FRANGE d.o.o. Zenica",
        "registrationDate": "2016-01-28"
      },
      {
        "id": "43-01-0087-08",
        "name": "DRUŠTVO ZA PROIZVODNJU, PROMET I USLUGE \"FEDI\" ZENICA d.o.o.",
        "category": "Proizvodnja",
        "address": "Zenica, Zenica, ul. Huseina Kulenovića br. 2.",
        "shortName": "\"FEDI\" d.o.o. ZENICA",
        "registrationDate": "2016-01-28"
      },
      {
        "id": "43-01-0023-16",
        "name": "\"BD TRADE\" Export-import d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Bulevar Kulina bana bb, Stadion \"Bilino polje\"-zapadna strana",
        "shortName": "\"BD TRADE\" d.o.o. Zenica",
        "registrationDate": "2016-01-27",
        "phone": "032 345 345"
      },
      {
        "id": "43-01-0073-11",
        "name": "Proizvodno uslužno društvo \"ŠAMOTER\" d.o.o. Zenica",
        "category": "Proizvodnja",
        "address": "Zenica, Zenica, Kučukovići broj 2",
        "shortName": "\"ŠAMOTER\" d.o.o. Zenica",
        "registrationDate": "2016-01-27"
      },
      {
        "id": "43-01-0006-12",
        "name": "Knjigovodstveno, prometno i uslužno društvo \"HAMZI\" d.o.o. Zenica",
        "category": "Finansije",
        "address": "Zenica, Zenica, Ulica Maršala Tita br. 22",
        "shortName": "KPUD \"HAMZI\" d.o.o.",
        "registrationDate": "2016-01-26",
        "email": "hamzi@knjigovodstvo.ba"
      },
      {
        "id": "43-01-0385-09",
        "name": "Trgovačko društvo \"STRONG AUTO\" d.o.o. Zenica",
        "category": "Auto-moto",
        "address": "Zenica, Zenica, Ulica Kamberovića Čikma br. 6",
        "shortName": "\"STRONG AUTO\" d.o.o. Zenica",
        "registrationDate": "2016-01-21",
        "phone": "032 456 456"
      },
      {
        "id": "43-01-0921-08",
        "name": "Društvo za promet usluge i posredništvo \"MEN\" d.o.o. Zenica",
        "category": "Usluge",
        "address": "Zenica, Zenica, Bulevar Kralja Tvrtka I bb",
        "shortName": "\"MEN\" d.o.o. Zenica",
        "registrationDate": "2016-01-20"
      },
      {
        "id": "43-01-0534-08",
        "name": "Proizvodno prometno i uslužno društvo \"BRKI PETROL-II\" d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Ul. Avde Smajlovića bb",
        "shortName": "\"BRKI PETROL-II\" d.o.o. Zenica",
        "registrationDate": "2016-01-20"
      },
      {
        "id": "43-01-0440-08",
        "name": "Društvo za upravljanje, promet i usluge \"AMS\" d.o.o. Zenica",
        "category": "Usluge",
        "address": "Zenica, Zenica, ulica Vatrogasni put broj 3",
        "shortName": "\"AMS\" d.o.o. Zenica",
        "registrationDate": "2016-01-20"
      },
      {
        "id": "43-01-0016-16",
        "name": "Društvo za trgovinu i usluge AJDO-PROM d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, ul. Bistua Nuova bb",
        "shortName": "AJDO-PROM d.o.o. Zenica",
        "registrationDate": "2016-01-19"
      },
      {
        "id": "43-01-0012-14",
        "name": "\"ORMAN OIL\" društvo ograničene odgovornosti d.o.o. Zenica",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Lukovo polje, Goraždanska bb",
        "shortName": "\"ORMAN OIL\" d.o.o. Zenica",
        "registrationDate": "2016-01-18",
        "phone": "032 567 567"
      },
      {
        "id": "43-01-0042-08",
        "name": "\"BEETLE\" d.o.o. Zenica",
        "category": "Ostalo",
        "address": "Zenica, Zenica, Vatrogasni put boj 1",
        "shortName": "\"BEETLE\" d.o.o. Zenica",
        "registrationDate": "2016-01-15"
      },
      {
        "id": "43-01-0116-08",
        "name": "Društvo za trgovinu i usluge \"ELPA\" Zenica d.o.o.",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Shoping centar \"Džananović\" Kamberovića čikma bb",
        "shortName": "\"ELPA\" Zenica d.o.o.",
        "registrationDate": "2016-01-15",
        "phone": "032 678 678"
      },
      {
        "id": "43-01-0010-16",
        "name": "Društvo sa ograničenom odgovornošću \"PČELICA MEDINA\" ZENICA",
        "category": "Trgovina",
        "address": "Zenica, Zenica, Ul. Maršala Tita broj 47",
        "shortName": "\"PČELICA MEDINA\" d.o.o. Zenica",
        "registrationDate": "2016-01-14",
        "website": "https://pcelica-medina.ba"
      }
    ]);
  }

  getTaxiSluzbe(): Observable<TaxiSluzba[]> {
    return of([
      { id: '1', name: 'Zenica Taxi', phone: '1501' },
      { id: '2', name: 'Almy Taxi', phone: '1502' },
      { id: '3', name: 'Best Taxi', phone: '1503' },
    ]);
  }

  getAutobuskeLinije(): Observable<TransportLinija[]> {
    return of([
      { id: '1', name: 'Linija 1', route: 'Autobuska stanica - Crkvice - Bolnica' },
      { id: '2', name: 'Linija 2', route: 'Autobuska stanica - Mokušnice - Brist' },
      { id: '3', name: 'Linija 3', route: 'Autobuska stanica - Radakovo - Babina Rijeka' },
    ]);
  }
  
  getWasteSchedules(): Observable<WasteSchedule[]> {
    return of([
        { neighborhood: 'Centar', type: 'Plastika i metal', dayOfWeek: 'Ponedjeljak', monthSchedule: 'Svake sedmice' },
        { neighborhood: 'Mokušnice', type: 'Papir i karton', dayOfWeek: 'Utorak', monthSchedule: '1. i 3. u mjesecu' },
        { neighborhood: 'Crkvice', type: 'Staklo', dayOfWeek: 'Srijeda', monthSchedule: '2. u mjesecu' },
        { neighborhood: 'Blatuša', type: 'Komunalni otpad', dayOfWeek: 'Četvrtak', monthSchedule: 'Svake sedmice' },
        { neighborhood: 'Radakovo', type: 'Bio-otpad', dayOfWeek: 'Petak', monthSchedule: 'Svake sedmice' },
    ]);
  }
}