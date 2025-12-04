// demo.js
const { runAutopoeticSystem } = require('./autopoeticCore');

// ЗАПУСКАЕМ АБСОЛЮТ НА МИНИМАЛКАХ
const system = runAutopoeticSystem();

// АНАЛИЗ РЕЗУЛЬТАТА
console.log('\n🔬 АНАЛИЗ:');
console.log(`• Система прошла ${system.iteration} итераций самоорганизации`);
console.log(`• Родилось ${system.activeContexts.length} устойчивых контекстов`);
console.log(`• Создано ${system.forms.length} форм`);
console.log(`• Самореферентность: ${system.detectSelfReference() ? 'ДА! 🎉' : 'нет'}`);

// ПОКАЗЫВАЕМ ЭВОЛЮЦИЮ КОНТЕКСТОВ
console.log('\n📈 ВЫЖИВШИЕ КОНТЕКСТЫ:');
system.activeContexts.forEach(context => {
    console.log(`  ${context.type} контекст: сила=${context.strength}, память=${context.memory.length} форм`);
});
