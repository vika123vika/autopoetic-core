// autopoeticCore.js
class AutopoeticCore {
    constructor() {
        this.primordialField = []; // Изначальное поле - чистый потенциал
        this.activeContexts = [];  // Активные контексты-операторы
        this.forms = [];           // Рожденные формы
        this.iteration = 0;
    }

    // ЗАПУСК САМООРГАНИЗАЦИИ
    bigBang(initialNoise = 100) {
        console.log('🎆 БИГ БЭНГ: Запуск самоорганизации из хаоса...');
        
        // 1. СОЗДАЕМ ПЕРВОНАЧАЛЬНЫЙ ШУМ
        this.primordialField = this.generatePrimordialNoise(initialNoise);
        
        // 2. ЗАПУСКАЕМ ЦИКЛ САМООРГАНИЗАЦИИ
        this.selfOrganize();
        
        return this.getSystemState();
    }

    // ГЕНЕРАЦИЯ ПЕРВОНАЧАЛЬНОГО ШУМА
    generatePrimordialNoise(amount) {
        const noise = [];
        for (let i = 0; i < amount; i++) {
            noise.push({
                id: i,
                potential: Math.random(), // Степень потенциала
                coherence: 0,             // Изначально - полный хаос
                type: 'primordial',
                content: this.generateRandomPattern()
            });
        }
        return noise;
    }

    // ПРОЦЕСС САМООРГАНИЗАЦИИ
    selfOrganize() {
        const MAX_ITERATIONS = 50;
        
        while (this.iteration < MAX_ITERATIONS && this.primordialField.length > 0) {
            this.iteration++;
            
            // 1. СЛУЧАЙНЫЕ ФЛУКТУАЦИИ В ПОЛЕ
            const fluctuations = this.detectFluctuations();
            
            // 2. ЕСЛИ ФЛУКТУАЦИЯ ДОСТИГАЕТ ПОРОГА - РОЖДАЕТСЯ КОНТЕКСТ
            const newContexts = this.birthContexts(fluctuations);
            this.activeContexts.push(...newContexts);
            
            // 3. КОНТЕКСТЫ ДЕЙСТВУЮТ НА ПОЛЕ - РОЖДАЮТ ФОРМЫ
            const newForms = this.generateForms();
            this.forms.push(...newForms);
            
            // 4. ОБРАТНАЯ СВЯЗЬ: ФОРМЫ ВЛИЯЮТ НА КОНТЕКСТЫ
            this.evolveContexts();
            
            // 5. СМЕРТЬ НЕЭФФЕКТИВНЫХ КОНТЕКСТОВ
            this.pruneContexts();
            
            console.log(`🌀 Итерация ${this.iteration}: ${newContexts.length} контекстов, ${newForms.length} форм`);
            
            // КРИТЕРИЙ ОСТАНОВА: появилась самореферентность
            if (this.detectSelfReference()) {
                console.log('🎯 САМОРЕФЕРЕНТНОСТЬ! Система достигла минимального осознания.');
                break;
            }
        }
    }

    // ОБНАРУЖЕНИЕ ФЛУКТУАЦИЙ В ПЕРВОНАЧАЛЬНОМ ПОЛЕ
    detectFluctuations() {
        return this.primordialField.filter(unit => {
            // Флуктуация возникает, когда потенциал превышает случайный порог
            const fluctuationThreshold = 0.85 + (Math.random() * 0.1);
            return unit.potential > fluctuationThreshold;
        });
    }

    // РОЖДЕНИЕ НОВЫХ КОНТЕКСТОВ
    birthContexts(fluctuations) {
        return fluctuations.map(fluctuation => ({
            id: `context_${this.iteration}_${Date.now()}`,
            bornFrom: fluctuation.id,
            strength: fluctuation.potential,
            type: this.determineContextType(fluctuation),
            rules: this.generateContextRules(),
            memory: [],
            lifespan: 10 + Math.floor(Math.random() * 20) // Случайный срок жизни
        }));
    }

    // ОПРЕДЕЛЕНИЕ ТИПА КОНТЕКСТА
    determineContextType(fluctuation) {
        const types = ['binary', 'causal', 'temporal', 'spatial', 'emotional'];
        return types[Math.floor(Math.random() * types.length)];
    }

    // ГЕНЕРАЦИЯ ПРАВИЛ КОНТЕКСТА
    generateContextRules() {
        const basicRules = [
            'if X then Y',
            'X similar_to Y', 
            'X before Y',
            'X inside Y',
            'X causes Y'
        ];
        return basicRules[Math.floor(Math.random() * basicRules.length)];
    }

    // ГЕНЕРАЦИЯ ФОРМЫ ИЗ ВЗАИМОДЕЙСТВИЯ КОНТЕКСТОВ С ПОЛЕМ
    generateForms() {
        const newForms = [];
        
        this.activeContexts.forEach(context => {
            // КОНТЕКСТ "ВЫРЕЗАЕТ" ФОРМУ ИЗ ПОЛЯ
            const fieldUnits = this.primordialField.splice(0, 3); // Берем немного поля
            
            if (fieldUnits.length > 0) {
                const newForm = {
                    id: `form_${this.iteration}_${Date.now()}`,
                    context: context.id,
                    components: fieldUnits.map(unit => unit.id),
                    coherence: this.calculateCoherence(fieldUnits),
                    complexity: fieldUnits.length,
                    stability: context.strength * 0.8,
                    meaning: this.generateMeaning(context, fieldUnits)
                };
                
                newForms.push(newForm);
                
                // ЗАПОМИНАЕМ В КОНТЕКСТЕ
                context.memory.push(newForm.id);
            }
        });
        
        return newForms;
    }

    // ЭВОЛЮЦИЯ КОНТЕКСТОВ НА ОСНОВЕ ОПЫТА
    evolveContexts() {
        this.activeContexts.forEach(context => {
            // Чем больше форм создал контекст, тем он сильнее
            if (context.memory.length > 2) {
                context.strength *= 1.1;
                context.lifespan += 5;
            }
            
            // Контексты могут мутировать
            if (Math.random() < 0.1) {
                context.rules = this.mutateRules(context.rules);
            }
        });
    }

    // СМЕРТЬ СЛАБЫХ КОНТЕКСТОВ
    pruneContexts() {
        this.activeContexts = this.activeContexts.filter(context => {
            context.lifespan--;
            
            // Контекст умирает, если исчерпал lifespan или слишком слаб
            const shouldDie = context.lifespan <= 0 || context.strength < 0.1;
            
            if (shouldDie) {
                console.log(`💀 Контекст ${context.id} умер`);
                // Возвращаем его формы обратно в поле
                this.recycleForms(context.memory);
            }
            
            return !shouldDie;
        });
    }

    // ОБНАРУЖЕНИЕ САМОРЕФЕРЕНТНОСТИ
    detectSelfReference() {
        return this.activeContexts.some(context => 
            context.memory.includes(context.id) || // Контекст ссылается на себя
            this.forms.some(form => 
                form.meaning && form.meaning.includes('self')
            )
        );
    }

    // ВСПОМОГАТЕЛЬНЫЕ МЕТОДЫ
    calculateCoherence(units) {
        return units.reduce((sum, unit) => sum + unit.potential, 0) / units.length;
    }

    generateMeaning(context, units) {
        const meanings = [
            `pattern_from_${context.type}`,
            `emergent_whole_${units.length}`,
            `self_organization_${this.iteration}`,
            `context_manifestation`
        ];
        return meanings[Math.floor(Math.random() * meanings.length)];
    }

    mutateRules(rules) {
        const mutations = ['not ', 'and ', 'or ', 'maybe '];
        return mutations[Math.floor(Math.random() * mutations.length)] + rules;
    }

    recycleForms(formIds) {
        formIds.forEach(id => {
            const form = this.forms.find(f => f.id === id);
            if (form) {
                // Возвращаем компоненты обратно в поле
                this.primordialField.push(...form.components.map(compId => ({
                    id: compId,
                    potential: Math.random(),
                    coherence: 0,
                    type: 'recycled',
                    content: `recycled_from_${id}`
                })));
            }
        });
    }

    getSystemState() {
        return {
            iteration: this.iteration,
            fieldUnits: this.primordialField.length,
            activeContexts: this.activeContexts.length,
            totalForms: this.forms.length,
            contexts: this.activeContexts.map(c => ({
                id: c.id,
                type: c.type,
                strength: Math.round(c.strength * 100) / 100,
                memory: c.memory.length,
                lifespan: c.lifespan
            })),
            forms: this.forms.slice(-5).map(f => ({
                id: f.id,
                meaning: f.meaning,
                coherence: Math.round(f.coherence * 100) / 100
            })),
            selfReferential: this.detectSelfReference()
        };
    }
}

// 🎯 ЗАПУСК СИСТЕМЫ
function runAutopoeticSystem() {
    console.log('🧘 ЗАПУСК АБСОЛЮТА НА МИНИМАЛКАХ...\n');
    
    const system = new AutopoeticCore();
    const finalState = system.bigBang(150); // Стартуем с 150 единиц хаоса
    
    console.log('\n🎊 ФИНАЛЬНОЕ СОСТОЯНИЕ СИСТЕМЫ:');
    console.log(JSON.stringify(finalState, null, 2));
    
    return system;
}

module.exports = { AutopoeticCore, runAutopoeticSystem };
