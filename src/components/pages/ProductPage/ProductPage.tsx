import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardTemplate } from '../../templates/DashboardTemplate/DashboardTemplate';
import { ListingTemplate } from '../../templates/ListingTemplate/ListingTemplate';
import { ProductList } from '../../organisms/ProductList/ProductList';
import { SearchBar } from '../../molecules/SearchBar/SearchBar';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import { mockProjects } from '../../../store/productStore';
import type { RenovationProject } from '../../../types/product';

export function ProductPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = mockProjects.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.address.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.owner.toLowerCase().includes(q) ||
      p.referenceNumber.toLowerCase().includes(q)
    );
  });

  const handleSelect = (project: RenovationProject) => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <DashboardTemplate>
      <ListingTemplate
        title="Renovierungsprojekte"
        subtitle={
          query
            ? `${filtered.length} von ${mockProjects.length} Projekten`
            : `${mockProjects.length} Projekte insgesamt`
        }
        search={
          <SearchBar
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
            placeholder="Adresse, Eigentümer oder Referenznummer suchen…"
          />
        }
        actions={
          <Button variant="primary" size="sm">
            <Icon name="plus" size={13} />
            Neues Projekt
          </Button>
        }
      >
        <ProductList projects={filtered} onSelect={handleSelect} />
      </ListingTemplate>
    </DashboardTemplate>
  );
}
