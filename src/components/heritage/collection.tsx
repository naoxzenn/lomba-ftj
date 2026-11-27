import { useState } from 'react';
import { ArrowUpRight, Landmark, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { filterHeritage, type Category, type HeritageItem } from '@/lib/heritage';

export function HeritageDetail({ item, onClose }: { item: HeritageItem | null; onClose: () => void }) {
  return <Dialog open={item !== null} onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="heritage-dialog">{item && <>
    {item.image ? <img className="detail-image" src={item.image} alt={item.name}/> : <div className="detail-emblem"><Landmark size={64}/><span>{item.year}</span></div>}
    <div className="detail-body"><p className="eyebrow">{item.tag}</p><DialogTitle className="detail-title">{item.name}</DialogTitle><div className="detail-meta"><span><MapPin size={14}/>{item.location}</span><span>{item.year}</span></div><DialogDescription className="detail-description">{item.details}</DialogDescription><Button variant="gold" asChild><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + ' Surakarta')}`} target="_blank" rel="noopener noreferrer">Lihat lokasi<ArrowUpRight/></a></Button>{item.image && <p className="illustration-note">Visual ilustratif untuk eksplorasi budaya.</p>}</div>
  </>}</DialogContent></Dialog>;
}

export function Collection() {
  const [category, setCategory] = useState<Category>('Semua');
  const [selected, setSelected] = useState<HeritageItem | null>(null);
  const items = filterHeritage(category);
  return <section id="jelajah" className="collection-section section-wrap">
    <div className="section-heading"><div><p className="eyebrow">TEMUKAN CERITA ANDA</p><h2>Jelajah <em>Surakarta.</em></h2></div><p>Dari jejak kerajaan hingga lorong para perajin.<br/>Setiap sudut punya kisah untuk dibawa pulang.</p></div>
    <div className="collection-toolbar"><div className="category-filters" aria-label="Kategori tempat">{(['Semua', 'Situs Bersejarah', 'Eksotis & Budaya'] as Category[]).map(filter => <Button key={filter} variant="filter" aria-pressed={filter === category} onClick={() => setCategory(filter)}>{filter}</Button>)}</div><span className="collection-count">{String(items.length).padStart(2, '0')} PILIHAN CERITA</span></div>
    <div className="heritage-grid">{items.map((item, index) => <Button key={item.id} variant="cultural" className="heritage-item" onClick={() => setSelected(item)} aria-label={`Jelajahi ${item.name}`}><span className="item-number">{String(index + 1).padStart(2, '0')}</span><span className="item-icon">{item.category === 'Situs Bersejarah' ? <Landmark/> : <Sparkles/>}</span><span className="item-text"><span className="item-tag">{item.tag}</span><span className="item-name">{item.name}</span><span className="item-description">{item.description}</span></span><ArrowUpRight className="item-arrow"/></Button>)}</div>
    <HeritageDetail item={selected} onClose={() => setSelected(null)}/>
  </section>;
}
