import React, { useState } from 'react';
import type { JournalEntryLine } from '../types';
import { accountList } from '../data/questions';

interface JournalEntryFormProps {
    onSubmit: (debits: JournalEntryLine[], credits: JournalEntryLine[]) => void;
}

export const JournalEntryForm: React.FC<JournalEntryFormProps> = ({ onSubmit }) => {
    // 初期状態として借方・貸方に1行ずつ空の入力欄を用意
    const [debits, setDebits] = useState<JournalEntryLine[]>([{ account: '', amount: 0 }]);
    const [credits, setCredits] = useState<JournalEntryLine[]>([{ account: '', amount: 0 }]);

    // 行の追加処理
    const addDebitRow = () => setDebits([...debits, { account: '', amount: 0 }]);
    const addCreditRow = () => setCredits([...credits, { account: '', amount: 0 }]);

    // 行の削除処理
    const removeDebitRow = (index: number) => setDebits(debits.filter((_, i) => i !== index));
    const removeCreditRow = (index: number) => setCredits(credits.filter((_, i) => i !== index));

    // 値の更新処理
    const updateLine = (
        type: 'debits' | 'credits',
        index: number,
        field: keyof JournalEntryLine,
        value: string | number
    ) => {
        if (type === 'debits') {
            const newDebits = [...debits];
            newDebits[index] = { ...newDebits[index], [field]: value };
            setDebits(newDebits);
        } else {
            const newCredits = [...credits];
            newCredits[index] = { ...newCredits[index], [field]: value };
            setCredits(newCredits);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(debits, credits);
    };

    // 借方と貸方の合計金額を計算
    const totalDebits = debits.reduce((sum, line) => sum + (Number(line.amount) || 0), 0);
    const totalCredits = credits.reduce((sum, line) => sum + (Number(line.amount) || 0), 0);
    const isBalanced = totalDebits === totalCredits && totalDebits > 0;

    return (
        <form onSubmit={handleSubmit} className="journal-entry-form">
            <div className="entry-grid" style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem' }}>

                {/* 借方(Debit)エリア */}
                <div className="side-debit" style={{ flex: 1 }}>
                    <h4 style={{ color: 'var(--primary-color)', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        借方 (Debits)
                    </h4>
                    {debits.map((line, index) => (
                        <div key={`debit-${index}`} style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', alignItems: 'center' }}>
                            <input
                                type="text"
                                list="account-list"
                                value={line.account}
                                onChange={(e) => updateLine('debits', index, 'account', e.target.value)}
                                placeholder="勘定科目"
                                required
                                style={{ flex: 2, padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                            />
                            <input
                                type="number"
                                value={line.amount || ''}
                                onChange={(e) => updateLine('debits', index, 'amount', Number(e.target.value))}
                                placeholder="金額"
                                required
                                min="0"
                                style={{ flex: 1, padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                            />
                            {debits.length > 1 && (
                                <button type="button" onClick={() => removeDebitRow(index)} style={{ color: 'var(--danger-color)', fontSize: '1.2rem', padding: '0 0.5rem' }}>
                                    &times;
                                </button>
                            )}
                        </div>
                    ))}
                    <button type="button" onClick={addDebitRow} className="btn btn-outline" style={{ marginTop: '1rem', width: '100%', fontSize: '0.9rem' }}>
                        + 借方の行を追加
                    </button>
                </div>

                {/* 貸方(Credit)エリア */}
                <div className="side-credit" style={{ flex: 1 }}>
                    <h4 style={{ color: 'var(--primary-color)', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        貸方 (Credits)
                    </h4>
                    {credits.map((line, index) => (
                        <div key={`credit-${index}`} style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', alignItems: 'center' }}>
                            <input
                                type="text"
                                list="account-list"
                                value={line.account}
                                onChange={(e) => updateLine('credits', index, 'account', e.target.value)}
                                placeholder="勘定科目"
                                required
                                style={{ flex: 2, padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                            />
                            <input
                                type="number"
                                value={line.amount || ''}
                                onChange={(e) => updateLine('credits', index, 'amount', Number(e.target.value))}
                                placeholder="金額"
                                required
                                min="0"
                                style={{ flex: 1, padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                            />
                            {credits.length > 1 && (
                                <button type="button" onClick={() => removeCreditRow(index)} style={{ color: 'var(--danger-color)', fontSize: '1.2rem', padding: '0 0.5rem' }}>
                                    &times;
                                </button>
                            )}
                        </div>
                    ))}
                    <button type="button" onClick={addCreditRow} className="btn btn-outline" style={{ marginTop: '1rem', width: '100%', fontSize: '0.9rem' }}>
                        + 貸方の行を追加
                    </button>
                </div>
            </div>

            {/* サジェスト(予測変換)用のデータリスト */}
            <datalist id="account-list">
                {accountList.map(acc => <option key={acc} value={acc} />)}
            </datalist>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--bg-primary)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <div><strong>借方合計:</strong> {totalDebits.toLocaleString()} 円</div>
                    <div><strong>貸方合計:</strong> {totalCredits.toLocaleString()} 円</div>
                </div>
                {!isBalanced && (totalDebits > 0 || totalCredits > 0) && (
                    <div style={{ color: 'var(--danger-color)', fontSize: '0.9rem', fontWeight: 500 }}>
                        ⚠️ 借方と貸方の合計が一致していません
                    </div>
                )}
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!isBalanced}
                    style={{ opacity: isBalanced ? 1 : 0.6, cursor: isBalanced ? 'pointer' : 'not-allowed' }}
                >
                    解答する
                </button>
            </div>
        </form>
    );
};
