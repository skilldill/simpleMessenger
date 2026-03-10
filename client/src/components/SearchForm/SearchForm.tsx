import { TextField } from "@radix-ui/themes";
import styles from './SearchForm.module.css';

export const SearchForm = () => {
    return (
        <form className={styles.searchForm}>
            <TextField.Root 
                placeholder="Введите имя…" 
                style={{ width: '100%' }}
                size="3"
            >
                <TextField.Slot>
                    {/* <MagnifyingGlassIcon height="16" width="16" /> */}
                </TextField.Slot>
            </TextField.Root>
        </form>
    );
}
