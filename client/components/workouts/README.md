# Workout Components

Componente React pentru gestionarea antrenamentelor în aplicația de fitness și nutriție.

## Componente

### WorkoutForm

Formular pentru adăugarea și editarea antrenamentelor.

**Props:**
- `initialData?: Workout` - Date inițiale pentru editare
- `onSave: (data: WorkoutFormData) => Promise<void>` - Callback pentru salvare
- `onCancel?: () => void` - Callback pentru anulare

**Câmpuri:**
- Data (obligatoriu)
- Nume exercițiu (obligatoriu)
- Seturi (obligatoriu, minim 1)
- Repetiții (obligatoriu, minim 1)
- Greutate în kg (opțional)
- Durată în minute (opțional)
- Notițe (opțional)

**Validare:**
Folosește Zod pentru validare client-side cu mesaje de eroare în limba română.

### WorkoutList

Componentă pentru afișarea listei de antrenamente.

**Props:**
- `workouts: Workout[]` - Lista de antrenamente
- `onEdit: (id: string) => void` - Callback pentru editare
- `onDelete: (id: string) => void` - Callback pentru ștergere

**Funcționalități:**
- Afișare antrenamente în ordine cronologică inversă
- Formatare date în limba română
- Butoane pentru editare și ștergere
- Confirmare înainte de ștergere
- Mesaj când nu există antrenamente

## Utilizare

```tsx
import WorkoutForm from '@/components/workouts/WorkoutForm';
import WorkoutList from '@/components/workouts/WorkoutList';

// În pagina de antrenamente
<WorkoutForm
  initialData={editingWorkout}
  onSave={handleSave}
  onCancel={handleCancel}
/>

<WorkoutList
  workouts={workouts}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
```

## Cerințe îndeplinite

- ✅ 4.1: Formular pentru adăugare antrenament
- ✅ 4.2: Câmpuri pentru dată, exercițiu, seturi, repetiții
- ✅ 4.3: Salvare în baza de date
- ✅ 4.4: Afișare listă în ordine cronologică inversă
- ✅ 4.5: Funcționalități de editare și ștergere
- ✅ 9.1: Validare cu mesaje de eroare specifice
- ✅ 9.2: Prevenire trimitere formular incomplet
- ✅ 9.5: Indicatori de încărcare
