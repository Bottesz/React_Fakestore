import React from 'react';
import { useContext } from 'react';

import TermekekSorAdmin from './TermekekSorAdmin';
import { TermekContext } from '../../contexts/TermekContext';

export default function TermekekAdmin() {
    const { termeklista } = useContext(TermekContext);
    console.log(termeklista);

    return (
        <div classname="table-responsive">
            <table classname="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Termék név</th>
                        <th>Ár</th>
                        <th>Leírás</th>
                        <th>Kategória</th>
                        <th>Kép</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        termeklista.map((termek) => {
                            return <TermekekSorAdmin termek={termek} key={termek.id} />
                        })
                    }
                </tbody>
            </table>
        </div>
    );
}