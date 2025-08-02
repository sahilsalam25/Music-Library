import React, { useState, useCallback } from 'react';
import { Song, FilterOptions } from '../../types';
import { mockSongs } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import FilterControl from '../MusicLibrary/FilterControl';
import AddSongForm from './AddSongForm';
import SongList from './SongList';

const MusicLibrary: React.FC = () => {
  const { user } = useAuth();
  const [songs, setSongs] = useState<Song[]>(mockSongs);
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    sortBy: 'title',
    sortOrder: 'asc',
    groupBy: 'none'
  });

  const handleAddSong = useCallback((newSong: Omit<Song, 'id'>) => {
    const song: Song = {
      ...newSong,
      id: Date.now().toString()
    };
    setSongs(prev => [...prev, song]);
  }, []);

  const handleDeleteSong = useCallback((id: string) => {
    setSongs(prev => prev.filter(song => song.id !== id));
  }, []);

  const handleFiltersChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Music Library</h1>
        <p className="text-gray-600">
          Discover and manage your music collection with advanced filtering and sorting
        </p>
      </div>

      {user?.role === 'admin' && (
        <div className="mb-6">
          <AddSongForm onAddSong={handleAddSong} />
        </div>
      )}

      <FilterControl filters={filters}
        onFiltersChange={handleFiltersChange}
        />

      <SongList
        songs={songs}
        filters={filters}
        onDeleteSong={user?.role === 'admin' ? handleDeleteSong : undefined}
      />
    </div>
  );
};

export default MusicLibrary;