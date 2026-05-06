import { RouterProvider } from 'react-router';
// routes.ts lives one level up from pages/
import { router } from '../routes';

function App() {
  return <RouterProvider router={router} />;
}

export default App;
